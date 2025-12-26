const credentials = [
  { id: 'admin', password: '1234' },
  { id: 'faculty1', password: 'pass1' },
  { id: 'john', password: 'doe123' },
  // To add more !!!!
];

exports.loginFaculty = (req, res) => {
  const { id, password } = req.body;

  const found = credentials.find(c => c.id === id && c.password === password);
  if (found) {
    return res.status(200).json({ message: 'Login successful', faculty: { id } });
  }

  return res.status(401).json({ error: 'Invalid ID or password' });
};
