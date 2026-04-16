export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { tenant, branch } = req.query;

  if (tenant !== 'koko-atelier-main' || branch !== '32983') {
    return res.status(403).json({ error: 'Invalid tenant or branch' });
  }

  const { name, email, phone, address } = req.body;

  if (!name || !email || !phone || !address) {
    return res.status(400).json({ error: 'name, email, phone, and address are required' });
  }

  const customerId = Math.floor(100000 + Math.random() * 900000);

  return res.status(201).json({
    customerId,
    name,
    email,
    phone,
    address,
    createdAt: new Date().toISOString(),
  });
}
