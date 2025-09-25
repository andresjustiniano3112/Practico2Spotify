const FormData = require("form-data");


function toFormData({ fields = {}, files = {} }) {
  const fd = new FormData();
  // campos simples
  Object.entries(fields).forEach(([k, v]) => {
    if (Array.isArray(v)) v.forEach(val => fd.append(k, val));
    else if (v !== undefined && v !== null) fd.append(k, v);
  });

  Object.entries(files).forEach(([name, file]) => {
    if (!file) return;
    if (Array.isArray(file)) {
      file.forEach(f => fd.append(name, f.buffer, { filename: f.originalname, contentType: f.mimetype }));
    } else {
      fd.append(name, file.buffer, { filename: file.originalname, contentType: file.mimetype });
    }
  });
  return fd;
}

module.exports = { toFormData };
