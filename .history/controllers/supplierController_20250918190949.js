const Supplier = require('../models/Supplier');

exports.index = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('suppliers/index', { suppliers });
};

exports.new = (req, res) => {
  res.render('suppliers/new');
};

exports.create = async (req, res) => {
  try {
    const { name, address, phone } = req.body;

    // Tạo mới supplier
    await Supplier.create({ name, address, phone });

    // Nếu bạn test Postman thì trả JSON
    if (req.headers['content-type'] === 'application/json') {
      return res.status(201).json({ message: "Supplier created successfully" });
    }

    // Nếu form submit từ browser thì redirect
    res.redirect('/suppliers');
  } catch (err) {
    console.error("Error creating supplier:", err.message);

    // Postman thì trả JSON
    if (req.headers['content-type'] === 'application/json') {
      return res.status(400).json({ error: err.message });
    }

    // Form web thì render lại trang với error
    res.status(400).render('suppliers/new', { error: err.message });
  }
};


exports.edit = async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  res.render('suppliers/edit', { supplier });
};

exports.update = async (req, res) => {
  const { name, address, phone } = req.body;
  await Supplier.findByIdAndUpdate(req.params.id, { name, address, phone });
  res.redirect('/suppliers');
};

exports.delete = async (req, res) => {
  await Supplier.findByIdAndDelete(req.params.id);
  res.redirect('/suppliers');
};
