const validate = (schema) => {
  return (req, res, next) => {
    const { value, error } = schema.validate(
      { ...req.query, ...req.params, ...req.body },
      { abortEarly: false, allowUnknown: true, stripUnknown: true }
    );

    if (error) {
      const errorMessage = error.details.map((d) => d.message).join(", ");
      return res.status(400).json({ success: false, message: errorMessage });
    }

    Object.assign(req, value);
    next();
  };
};

module.exports = validate;