const db = require('../models/ticketsModel');
let nextId = 1;

  const initId = () => {
  const all = db.read();
  if (all.length) nextId = Math.max(...all.map(t => t.id)) + 1;
};
initId()
exports.getAll = (req, res) => res.json(db.read())
   exports.getById = (req, res) => {
  const ticket = db.read().find(t => t.id == req.params.id);
  if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
  res.json(ticket);
}
exports.create = (req, res) => {
  const { title, description, priority, user } = req.body;
      const newTicket = { id: nextId++, title, description, priority, user, status: 'pending' };
     const tickets = db.read()
  tickets.push(newTicket)
  db.write(tickets);
  res.status(201).json(newTicket);
};

exports.update = (req, res) => {
  const tickets = db.read();
      const ticket = tickets.find(t => t.id == req.params.id);
  if (!ticket) return res.status(404).json({ error: 'Ticket not found' });

  const { title, description, priority } = req.body
  if (title) ticket.title = title;
   if (description) ticket.description = description
    if (priority) ticket.priority = priority

  db.write(tickets);
  res.json(ticket);
};

exports.delete = (req, res) => {
  const tickets = db.read();
     const index = tickets.findIndex(t => t.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Ticket not found' });

  tickets.splice(index, 1);
    db.write(tickets);
  res.status(204).end();
};

exports.resolve = (req, res) => {
       const tickets = db.read();
       const ticket = tickets.find(t => t.id == req.params.id);
      if (!ticket) return res.status(404).json({ error: 'Ticket not found' })
  ticket.status = 'resolved';
  db.write(tickets)
  res.json(ticket)
}