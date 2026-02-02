// ===== Sample Data: AI Wins Across IT =====
const aiWinsData = [
  {
    id: 1,
    persona: "DevOps Engineer",
    category: "Automation",
    prompt: "Generate a Kubernetes deployment YAML for a Node.js app with 3 replicas, health checks, and resource limits",
    useCases: ["Infrastructure as Code", "Container Orchestration", "CI/CD"],
    instructions: [
      "Open your AI assistant (ChatGPT, Claude, Copilot)",
      "Paste the prompt with your specific app requirements",
      "Review the generated YAML for security best practices",
      "Customize resource limits based on your cluster capacity",
      "Apply with: kubectl apply -f deployment.yaml"
    ]
  },
  {
    id: 2,
    persona: "Security Analyst",
    category: "Security",
    prompt: "Analyze this log file for potential security threats and create an incident report with severity ratings",
    useCases: ["Threat Detection", "Incident Response", "Log Analysis"],
    instructions: [
      "Export suspicious logs to a text file",
      "Sanitize any sensitive data (PII, credentials)",
      "Provide context about your infrastructure",
      "Ask AI to categorize threats by MITRE ATT&CK framework",
      "Generate actionable remediation steps"
    ]
  },
  {
    id: 3,
    persona: "Database Administrator",
    category: "Database",
    prompt: "Optimize this SQL query for better performance and suggest appropriate indexes",
    useCases: ["Query Optimization", "Performance Tuning", "Index Design"],
    instructions: [
      "Share the slow query with execution plan",
      "Provide table schemas and current indexes",
      "Mention expected data volume and growth",
      "Review suggested optimizations",
      "Test in staging before production deployment"
    ]
  },
  {
    id: 4,
    persona: "Help Desk Technician",
    category: "Support",
    prompt: "Create a troubleshooting decision tree for common VPN connection issues",
    useCases: ["Knowledge Base", "Self-Service", "Ticket Reduction"],
    instructions: [
      "List your organization's VPN solutions",
      "Provide common error messages users report",
      "Ask AI to create a flowchart-style guide",
      "Add screenshots to each troubleshooting step",
      "Publish to internal wiki or ticketing system"
    ]
  },
  {
    id: 5,
    persona: "System Administrator",
    category: "Automation",
    prompt: "Write a PowerShell script to audit Active Directory users inactive for 90+ days",
    useCases: ["User Management", "Compliance", "Security Hygiene"],
    instructions: [
      "Specify your AD structure and OU requirements",
      "Define what 'inactive' means (last logon, password age)",
      "Request email notification functionality",
      "Add CSV export for management reporting",
      "Schedule via Task Scheduler for weekly runs"
    ]
  },
  {
    id: 6,
    persona: "Network Engineer",
    category: "Infrastructure",
    prompt: "Generate Cisco IOS configuration for VLAN segregation with inter-VLAN routing",
    useCases: ["Network Design", "Segmentation", "Configuration"],
    instructions: [
      "Document your current network topology",
      "List required VLANs with IP ranges",
      "Specify trunk ports and access ports",
      "Include ACLs for security requirements",
      "Validate config in lab environment first"
    ]
  },
  {
    id: 7,
    persona: "Cloud Architect",
    category: "Cloud",
    prompt: "Design a multi-region disaster recovery architecture for AWS with RTO of 15 minutes",
    useCases: ["Disaster Recovery", "High Availability", "Architecture Design"],
    instructions: [
      "Define your critical services and dependencies",
      "Specify data consistency requirements",
      "Provide current infrastructure overview",
      "Review proposed architecture diagrams",
      "Calculate cost estimates for DR infrastructure"
    ]
  },
  {
    id: 8,
    persona: "IT Manager",
    category: "Management",
    prompt: "Create a technology roadmap presentation for migrating from on-prem to hybrid cloud",
    useCases: ["Strategic Planning", "Stakeholder Communication", "Budget Planning"],
    instructions: [
      "List current on-prem workloads and their owners",
      "Define business drivers for migration",
      "Request phased approach with milestones",
      "Include risk assessment and mitigation strategies",
      "Add cost-benefit analysis for executives"
    ]
  },
  {
    id: 9,
    persona: "QA Engineer",
    category: "Testing",
    prompt: "Generate comprehensive test cases for a user authentication API including edge cases",
    useCases: ["Test Planning", "API Testing", "Quality Assurance"],
    instructions: [
      "Provide API documentation or OpenAPI spec",
      "List authentication methods (OAuth, JWT, etc.)",
      "Request positive and negative test scenarios",
      "Include security test cases (injection, brute force)",
      "Format output for your test management tool"
    ]
  },
  {
    id: 10,
    persona: "Data Engineer",
    category: "Data",
    prompt: "Write an Apache Spark job to transform JSON logs into a star schema for analytics",
    useCases: ["ETL Pipeline", "Data Modeling", "Big Data"],
    instructions: [
      "Share sample JSON structure",
      "Define dimension and fact tables needed",
      "Specify output format (Parquet, Delta Lake)",
      "Request error handling and logging",
      "Include data quality checks"
    ]
  },
  {
    id: 11,
    persona: "Security Analyst",
    category: "Security",
    prompt: "Create a phishing simulation email template that tests employee security awareness",
    useCases: ["Security Awareness", "Training", "Compliance"],
    instructions: [
      "Define the scenario (fake IT notice, shipping, etc.)",
      "Ensure template follows your security policies",
      "Create matching landing page for click tracking",
      "Prepare training content for those who fail",
      "Schedule campaign with management approval"
    ]
  },
  {
    id: 12,
    persona: "DevOps Engineer",
    category: "Automation",
    prompt: "Build a GitHub Actions workflow for Node.js with testing, security scanning, and deployment",
    useCases: ["CI/CD", "DevSecOps", "Automation"],
    instructions: [
      "Specify Node.js version and package manager",
      "List required security scanning tools (Snyk, etc.)",
      "Define deployment targets (AWS, Azure, etc.)",
      "Request environment-specific configurations",
      "Add notification integrations (Slack, Teams)"
    ]
  }
];

// ===== DOM Elements =====
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const personaFilter = document.getElementById('personaFilter');
const categoryFilter = document.getElementById('categoryFilter');
const resetFiltersBtn = document.getElementById('resetFilters');
const tableBody = document.getElementById('tableBody');
const resultsCount = document.getElementById('resultsCount');
const emptyState = document.getElementById('emptyState');
const tableWrapper = document.querySelector('.table-wrapper');

// Stats elements
const totalEntriesEl = document.getElementById('total-entries');
const totalPersonasEl = document.getElementById('total-personas');
const totalUseCasesEl = document.getElementById('total-use-cases');
const lastUpdatedEl = document.getElementById('lastUpdated');

// ===== State =====
let currentSort = { key: null, direction: 'asc' };
let filteredData = [...aiWinsData];

// ===== Initialize =====
function init() {
  populateFilters();
  updateStats();
  renderTable(aiWinsData);
  setupEventListeners();
  setLastUpdated();
}

// ===== Populate Filter Dropdowns =====
function populateFilters() {
  // Get unique personas
  const personas = [...new Set(aiWinsData.map(item => item.persona))].sort();
  personas.forEach(persona => {
    const option = document.createElement('option');
    option.value = persona;
    option.textContent = persona;
    personaFilter.appendChild(option);
  });
  
  // Get unique categories
  const categories = [...new Set(aiWinsData.map(item => item.category))].sort();
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

// ===== Update Stats =====
function updateStats() {
  const uniquePersonas = new Set(aiWinsData.map(item => item.persona));
  const allUseCases = aiWinsData.flatMap(item => item.useCases);
  const uniqueUseCases = new Set(allUseCases);
  
  totalEntriesEl.textContent = aiWinsData.length;
  totalPersonasEl.textContent = uniquePersonas.size;
  totalUseCasesEl.textContent = uniqueUseCases.size;
}

// ===== Set Last Updated =====
function setLastUpdated() {
  const now = new Date();
  lastUpdatedEl.textContent = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// ===== Render Table =====
function renderTable(data) {
  // Clear existing rows
  tableBody.innerHTML = '';
  
  if (data.length === 0) {
    tableWrapper.style.display = 'none';
    emptyState.style.display = 'block';
    resultsCount.textContent = 'No results found';
    return;
  }
  
  tableWrapper.style.display = 'block';
  emptyState.style.display = 'none';
  resultsCount.textContent = `Showing ${data.length} result${data.length !== 1 ? 's' : ''}`;
  
  data.forEach((item, index) => {
    const row = document.createElement('tr');
    row.style.animationDelay = `${Math.min(index * 0.05, 0.25)}s`;
    
    row.innerHTML = `
      <td>${escapeHtml(item.persona)}</td>
      <td>${escapeHtml(item.prompt)}</td>
      <td>
        <div class="use-case-tags">
          ${item.useCases.map(uc => `<span class="tag">${escapeHtml(uc)}</span>`).join('')}
        </div>
      </td>
      <td>
        <ol class="instructions-list">
          ${item.instructions.map(inst => `<li>${escapeHtml(inst)}</li>`).join('')}
        </ol>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
}

// ===== Filter Data =====
function filterData() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedPersona = personaFilter.value;
  const selectedCategory = categoryFilter.value;
  
  filteredData = aiWinsData.filter(item => {
    // Search filter
    const matchesSearch = !searchTerm || 
      item.persona.toLowerCase().includes(searchTerm) ||
      item.prompt.toLowerCase().includes(searchTerm) ||
      item.useCases.some(uc => uc.toLowerCase().includes(searchTerm)) ||
      item.instructions.some(inst => inst.toLowerCase().includes(searchTerm));
    
    // Persona filter
    const matchesPersona = !selectedPersona || item.persona === selectedPersona;
    
    // Category filter
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    
    return matchesSearch && matchesPersona && matchesCategory;
  });
  
  // Re-apply current sort
  if (currentSort.key) {
    sortData(currentSort.key, currentSort.direction, false);
  }
  
  renderTable(filteredData);
}

// ===== Sort Data =====
function sortData(key, direction = 'asc', toggleDirection = true) {
  // Toggle direction if clicking same column
  if (toggleDirection && currentSort.key === key) {
    direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
  }
  
  currentSort = { key, direction };
  
  filteredData.sort((a, b) => {
    let valA = a[key];
    let valB = b[key];
    
    // Handle array values (useCases)
    if (Array.isArray(valA)) valA = valA.join(', ');
    if (Array.isArray(valB)) valB = valB.join(', ');
    
    // String comparison
    if (typeof valA === 'string') {
      valA = valA.toLowerCase();
      valB = valB.toLowerCase();
    }
    
    if (valA < valB) return direction === 'asc' ? -1 : 1;
    if (valA > valB) return direction === 'asc' ? 1 : -1;
    return 0;
  });
  
  // Update sort indicators
  document.querySelectorAll('.wiki-table th').forEach(th => {
    th.classList.remove('sort-asc', 'sort-desc');
  });
  
  const sortedHeader = document.querySelector(`[data-sort="${key}"]`);
  if (sortedHeader) {
    sortedHeader.classList.add(direction === 'asc' ? 'sort-asc' : 'sort-desc');
  }
  
  renderTable(filteredData);
}

// ===== Reset Filters =====
function resetFilters() {
  searchInput.value = '';
  personaFilter.value = '';
  categoryFilter.value = '';
  clearSearchBtn.classList.remove('visible');
  currentSort = { key: null, direction: 'asc' };
  
  // Remove sort indicators
  document.querySelectorAll('.wiki-table th').forEach(th => {
    th.classList.remove('sort-asc', 'sort-desc');
  });
  
  filteredData = [...aiWinsData];
  renderTable(filteredData);
}

// ===== Event Listeners =====
function setupEventListeners() {
  // Search input with debounce
  let searchTimeout;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    clearSearchBtn.classList.toggle('visible', searchInput.value.length > 0);
    searchTimeout = setTimeout(filterData, 300);
  });
  
  // Clear search button
  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearSearchBtn.classList.remove('visible');
    filterData();
    searchInput.focus();
  });
  
  // Filter dropdowns
  personaFilter.addEventListener('change', filterData);
  categoryFilter.addEventListener('change', filterData);
  
  // Reset filters button
  resetFiltersBtn.addEventListener('click', resetFilters);
  
  // Sortable headers
  document.querySelectorAll('.wiki-table th.sortable').forEach(th => {
    th.addEventListener('click', () => {
      const sortKey = th.dataset.sort;
      sortData(sortKey);
    });
  });
  
  // Keyboard navigation
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      clearSearchBtn.classList.remove('visible');
      filterData();
    }
  });
}

// ===== Utility Functions =====
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ===== Debounce utility =====
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ===== Start the app =====
document.addEventListener('DOMContentLoaded', init);
