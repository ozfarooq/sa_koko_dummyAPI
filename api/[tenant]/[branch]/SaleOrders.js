export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { tenant, branch } = req.query;

  if (tenant !== 'koko-atelier-main' || branch !== '32983') {
    return res.status(403).json({ error: 'Invalid tenant or branch' });
  }

  const { customerId, item, price, quantity } = req.body;

  if (!customerId || !item || price === undefined || quantity === undefined) {
    return res.status(400).json({ error: 'customerId, item, price, and quantity are required' });
  }

  const orderNumber = Math.floor(100000 + Math.random() * 900000);
  const saleOrderId = `SO-${orderNumber}`;
  const lineTotal = parseFloat(price) * parseInt(quantity);

  return res.status(201).json({
    saleOrderId,
    customerId,
    item,
    price: parseFloat(price),
    quantity: parseInt(quantity),
    lineTotal,
    currency: 'USD',
    status: 'pending',
    createdAt: new Date().toISOString(),
  });
}
