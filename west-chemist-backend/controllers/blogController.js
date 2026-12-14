const Blog = require('../models/Blog');
const { LEGACY_POM_BLOG_SLUGS, detectPomComplianceIssues, sanitizeServiceText } = require('../utils/pomCompliance');

const COMPLIANT_WL_BLOG = {
  title: 'Understanding Clinical Weight Management: What to Expect at Your Consultation',
  slug: 'clinical-weight-management-consultation',
  subject: 'Weight Management',
  description: `<p>Achieving sustainable weight management can be challenging, and safe, long-term progress benefits from structured clinical oversight rather than guesswork alone.</p>
<h3>What happens during an assessment?</h3>
<p>At West Chemist in Northampton, our GPhC-registered pharmacist conducts a private, face-to-face consultation covering:</p>
<ul>
  <li>A comprehensive review of your medical history, current medication, and health goals.</li>
  <li>Height, weight, BMI, and relevant health measurements where clinically appropriate.</li>
  <li>Individualised nutrition, lifestyle, and clinically appropriate support options where suitable.</li>
</ul>
<h3>Important clinical note</h3>
<p>All treatment options depend on clinical eligibility, suitability, and professional assessment. Booking a consultation does not guarantee that medication will be prescribed or supplied. Visit our <a href="/weight-loss">Weight Management Clinic page</a> for further details.</p>`,
  images: ['https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1200&q=80']
};

// Get all blogs
const getAllBlogs = async (req, res) => {
  try {
    // Cleanup: Purge non-health dummy test blogs (e.g. VCX, website navigation headers)
    await Blog.deleteMany({
      $or: [
        { title: { $regex: /^vcx$/i } },
        { title: { $regex: /test|dummy|xyz/i } },
        { description: { $regex: /navigation headers|sub-mark|favicon/i } }
      ]
    });

    // Migrate legacy POM-titled weight-loss blog if present in database
    await Blog.updateMany(
      { slug: { $in: Array.from(LEGACY_POM_BLOG_SLUGS) } },
      { $set: COMPLIANT_WL_BLOG }
    );

    // Migration helper: fix any blog with broken/empty images in database
    await Blog.updateMany(
      { $or: [ { images: { $size: 0 } }, { images: "https://images.unsplash.com/photo-1559839734-2b71f1536783?w=800&q=80" } ] },
      { $set: { images: ["https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&q=80"] } }
    );

    const rawBlogs = await Blog.find().sort({ date: -1 });
    const blogs = rawBlogs.map((b) => {
      const obj = b.toObject();
      obj.title = sanitizeServiceText(obj.title);
      obj.description = sanitizeServiceText(obj.description);
      return obj;
    });
    res.status(200).json({
      success: true,
      count: blogs.length,
      data: blogs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error retrieving blogs',
      error: error.message
    });
  }
};

// Get blog by slug
const getBlogBySlug = async (req, res) => {
  try {
    const reqSlug = String(req.params.slug || '').toLowerCase().trim();
    if (LEGACY_POM_BLOG_SLUGS.has(reqSlug)) {
      await Blog.updateMany(
        { slug: reqSlug },
        { $set: COMPLIANT_WL_BLOG }
      );
      const migrated = await Blog.findOne({ slug: COMPLIANT_WL_BLOG.slug });
      if (migrated) {
        return res.status(200).json({ success: true, data: migrated });
      }
    }

    const blog = await Blog.findOne({ slug: reqSlug });
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }
    const obj = blog.toObject();
    obj.title = sanitizeServiceText(obj.title);
    obj.description = sanitizeServiceText(obj.description);
    res.status(200).json({
      success: true,
      data: obj
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error retrieving blog post',
      error: error.message
    });
  }
};

// Create new blog
const createBlog = async (req, res) => {
  try {
    const { title, slug, subject, description, images, date, verificationTitle, verificationSubtitle } = req.body;

    if (!title || !slug || !subject || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title, slug, subject, and description are required fields'
      });
    }

    if (title.trim().length < 3 || subject.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Blog title and category must be valid health topics'
      });
    }

    const trimmedSlug = slug.trim().toLowerCase();

    const complianceFlags = detectPomComplianceIssues({ title, slug: trimmedSlug, subject, description });
    if (complianceFlags.length > 0) {
      return res.status(400).json({
        success: false,
        message: `UK medicines advertising rules prohibit promoting prescription-only medicines in public articles (${complianceFlags.join(', ')}).`
      });
    }

    // Check if slug is unique
    const existingBlog = await Blog.findOne({ slug: trimmedSlug });
    if (existingBlog) {
      return res.status(409).json({
        success: false,
        message: 'A blog with this URL slug already exists. Please choose a unique URL.'
      });
    }

    // High quality medical fallback image if none provided
    const validImages = Array.isArray(images) && images.length > 0 && images[0]
      ? images 
      : ["https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&q=80"];

    const blog = await Blog.create({
      title: title.trim(),
      slug: trimmedSlug,
      subject: subject.trim(),
      description,
      images: validImages,
      verificationTitle: verificationTitle ? verificationTitle.trim() : 'Medically Verified',
      verificationSubtitle: verificationSubtitle ? verificationSubtitle.trim() : 'By Pharmacy Team',
      date: date || new Date()
    });

    res.status(201).json({
      success: true,
      message: 'Blog post successfully created!',
      data: blog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error creating blog post',
      error: error.message
    });
  }
};

// Update blog
const updateBlog = async (req, res) => {
  try {
    const { title, slug, subject, description, images, date, verificationTitle, verificationSubtitle } = req.body;
    const blogId = req.params.id;

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }

    const complianceFlags = detectPomComplianceIssues({ title, slug, subject, description });
    if (complianceFlags.length > 0) {
      return res.status(400).json({
        success: false,
        message: `UK medicines advertising rules prohibit promoting prescription-only medicines in public articles (${complianceFlags.join(', ')}).`
      });
    }

    if (slug) {
      const trimmedSlug = slug.trim().toLowerCase();

    const complianceFlags = detectPomComplianceIssues({ title, slug: trimmedSlug, subject, description });
    if (complianceFlags.length > 0) {
      return res.status(400).json({
        success: false,
        message: `UK medicines advertising rules prohibit promoting prescription-only medicines in public articles (${complianceFlags.join(', ')}).`
      });
    }
      // Check if slug is already taken by another blog
      const existingBlog = await Blog.findOne({ slug: trimmedSlug, _id: { $ne: blogId } });
      if (existingBlog) {
        return res.status(409).json({
          success: false,
          message: 'A blog with this URL slug already exists. Please choose a unique URL.'
        });
      }
      blog.slug = trimmedSlug;
    }

    if (title) blog.title = title.trim();
    if (subject) blog.subject = subject.trim();
    if (description) blog.description = description;
    if (images) blog.images = images;
    if (date) blog.date = date;
    if (verificationTitle !== undefined) blog.verificationTitle = verificationTitle.trim();
    if (verificationSubtitle !== undefined) blog.verificationSubtitle = verificationSubtitle.trim();

    await blog.save();

    res.status(200).json({
      success: true,
      message: 'Blog post successfully updated!',
      data: blog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error updating blog post',
      error: error.message
    });
  }
};

// Delete blog
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Blog post successfully deleted!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error deleting blog post',
      error: error.message
    });
  }
};

module.exports = {
  getAllBlogs,
  getBlogBySlug,
  createBlog,
  updateBlog,
  deleteBlog
};

