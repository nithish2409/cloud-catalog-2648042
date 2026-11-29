const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.use(express.static('public'));
app.get('/', (req, res) => res.redirect('/index.html'));

const services = [
  { serviceId: 'ec2', serviceName: 'Amazon EC2', category: 'IaaS', pricingModel: 'Per instance running time' },
  { serviceId: 'lambda', serviceName: 'AWS Lambda', category: 'PaaS', pricingModel: 'Per request and execution duration' },
  { serviceId: 'cloud-run', serviceName: 'Google Cloud Run', category: 'PaaS', pricingModel: 'Usage-based compute' },
  { serviceId: 'workspace', serviceName: 'Google Workspace', category: 'SaaS', pricingModel: 'Per user subscription' }
];

app.get('/api/services', (req, res) => res.json(services));
app.get('/api/status', (req, res) => {
  res.json({ status: 'Operational', developer: 'Nithish R', environment: 'Cloud PaaS' });
});

if (require.main === module) {
  app.listen(port, () => console.log('Catalog listening on port', port));
}

module.exports = app;
