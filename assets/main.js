{
  // skill groups, rendered into the skills section
  const groups = [
    ['azure platform', ['Landing Zones', 'Management Groups', 'Azure Policy', 'App Service', 'Azure Virtual Desktop', 'Storage', 'Cost optimisation']],
    ['containers', ['AKS', 'Kubernetes', 'Docker', 'ACR', 'HPA', 'Blue-green releases']],
    ['infrastructure as code', ['Terraform', 'Modules', 'Remote state and locking', 'ARM templates', 'Azure CLI']],
    ['ci/cd', ['Azure DevOps YAML', 'GitHub Actions', 'JFrog Artifactory', 'Multi-stage pipelines', 'OIDC service connections', 'Environment approvals']],
    ['networking', ['Hub-spoke', 'VNet peering', 'Private Endpoints', 'Private DNS', 'Azure Firewall', 'Bastion', 'App Gateway WAF', 'Traffic Manager', 'VPN Gateway', 'ExpressRoute']],
    ['identity and security', ['Entra ID', 'PIM', 'Managed Identities', 'RBAC', 'Key Vault', 'Defender for Cloud', 'SonarQube', 'TFLint']],
    ['observability', ['Azure Monitor', 'Log Analytics', 'Application Insights', 'Prometheus', 'Grafana']],
    ['integration', ['Logic Apps', 'Functions', 'Service Bus', 'Event Grid', 'API Management', 'Kafka']],
    ['backup, dr and data', ['Azure Backup', 'Site Recovery', 'ADLS', 'Databricks', 'Power BI']],
    ['scripting and tools', ['PowerShell', 'Bash', 'Git', 'Linux', 'Windows Server']],
    ['delivery', ['SAFe PI planning', 'RAID', 'SIT / NFT environments', 'Stakeholder management', 'Jira', 'ServiceNow']],
    ['aws (working knowledge)', ['EC2', 'S3', 'VPC', 'IAM', 'ECR', 'Route 53']]
  ];
  const grid = document.getElementById('skills-grid');
  if (grid) grid.innerHTML = groups.map(([t, list]) =>
    `<div class="skill"><h3>${t}</h3><div>${list.map(s => `<span>${s}</span>`).join('')}</div></div>`).join('');

  // highlight the section in view
  const links = [...document.querySelectorAll('.nav a:not(.cta)')];
  const watcher = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('section[id]').forEach(s => watcher.observe(s));
}
