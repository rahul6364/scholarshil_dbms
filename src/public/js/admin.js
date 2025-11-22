// Admin Dashboard JavaScript

async function showAddScholarship() {
  const providers = await fetchProviders();
  const providerOptions = providers.map(p => `<option value="${p.provider_id}">${p.name}</option>`).join('');
  
  const content = `
    <div class="card mt-3">
      <div class="card-header"><h5>Add Scholarship</h5></div>
      <div class="card-body">
        <form onsubmit="addScholarship(event)">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Provider</label>
              <select class="form-select" id="provider_id" required>${providerOptions}</select>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Name</label>
              <input type="text" class="form-control" id="name" required>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Amount</label>
              <input type="number" class="form-control" id="amount">
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Deadline</label>
              <input type="date" class="form-control" id="deadline">
            </div>
          </div>
          <div class="mb-3">
            <label class="form-label">Description</label>
            <textarea class="form-control" id="description" rows="3"></textarea>
          </div>
          <h6>Criteria</h6>
          <div class="row">
            <div class="col-md-3 mb-3">
              <label class="form-label">Min Income</label>
              <input type="number" class="form-control" id="min_income">
            </div>
            <div class="col-md-3 mb-3">
              <label class="form-label">Min Percentage</label>
              <input type="number" class="form-control" id="min_percentage" step="0.01">
            </div>
            <div class="col-md-3 mb-3">
              <label class="form-label">Gender</label>
              <select class="form-select" id="gender">
                <option value="Any">Any</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div class="col-md-3 mb-3">
              <label class="form-label">Community</label>
              <input type="text" class="form-control" id="community" value="Any">
            </div>
          </div>
          <div class="row">
            <div class="col-md-6 mb-3">
              <div class="form-check">
                <input class="form-check-input" type="checkbox" id="sports_required">
                <label class="form-check-label">Sports Required</label>
              </div>
            </div>
            <div class="col-md-6 mb-3">
              <div class="form-check">
                <input class="form-check-input" type="checkbox" id="disability_required">
                <label class="form-check-label">Disability Required</label>
              </div>
            </div>
          </div>
          <button type="submit" class="btn btn-success">Add Scholarship</button>
        </form>
      </div>
    </div>
  `;
  document.getElementById('contentArea').innerHTML = content;
}

async function addScholarship(event) {
  event.preventDefault();
  
  const data = {
    provider_id: document.getElementById('provider_id').value,
    name: document.getElementById('name').value,
    amount: document.getElementById('amount').value,
    deadline: document.getElementById('deadline').value,
    description: document.getElementById('description').value,
    min_income: document.getElementById('min_income').value,
    min_percentage: document.getElementById('min_percentage').value,
    gender: document.getElementById('gender').value,
    community: document.getElementById('community').value,
    sports_required: document.getElementById('sports_required').checked ? 1 : 0,
    disability_required: document.getElementById('disability_required').checked ? 1 : 0
  };
  
  try {
    const response = await fetch('/admin/scholarships', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    const result = await response.json();
    if (response.ok) {
      alert('Scholarship added successfully!');
      document.getElementById('contentArea').innerHTML = '';
    } else {
      alert(result.error || 'Error adding scholarship');
    }
  } catch (error) {
    alert('Error adding scholarship');
  }
}

async function manageScholarships() {
  try {
    const response = await fetch('/api/scholarships');
    const scholarships = await response.json();
    
    let tableRows = scholarships.map(s => `
      <tr>
        <td>${s.name}</td>
        <td>${s.provider_name || 'N/A'}</td>
        <td>₹${s.amount || 'N/A'}</td>
        <td>${s.deadline || 'N/A'}</td>
        <td>
          <button class="btn btn-sm btn-danger" onclick="deleteScholarship(${s.scholarship_id})">Delete</button>
        </td>
      </tr>
    `).join('');
    
    const content = `
      <div class="card mt-3">
        <div class="card-header"><h5>Manage Scholarships</h5></div>
        <div class="card-body">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>Name</th>
                <th>Provider</th>
                <th>Amount</th>
                <th>Deadline</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </div>
    `;
    document.getElementById('contentArea').innerHTML = content;
  } catch (error) {
    alert('Error loading scholarships');
  }
}

async function deleteScholarship(id) {
  if (!confirm('Delete this scholarship?')) return;
  
  try {
    const response = await fetch(`/admin/scholarships/${id}`, { method: 'DELETE' });
    const result = await response.json();
    if (response.ok) {
      alert('Scholarship deleted!');
      manageScholarships();
    } else {
      alert(result.error || 'Error deleting scholarship');
    }
  } catch (error) {
    alert('Error deleting scholarship');
  }
}

async function viewStudents() {
  try {
    const response = await fetch('/admin/students');
    const students = await response.json();
    
    let tableRows = students.map(s => `
      <tr>
        <td>${s.name}</td>
        <td>${s.email}</td>
        <td>${s.gender || 'N/A'}</td>
        <td>${s.community || 'N/A'}</td>
        <td>₹${s.income || 'N/A'}</td>
        <td>${s.percentage || 'N/A'}%</td>
        <td>${s.sports ? 'Yes' : 'No'}</td>
        <td>${s.disability ? 'Yes' : 'No'}</td>
      </tr>
    `).join('');
    
    const content = `
      <div class="card mt-3">
        <div class="card-header"><h5>All Students</h5></div>
        <div class="card-body">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Gender</th>
                <th>Community</th>
                <th>Income</th>
                <th>Percentage</th>
                <th>Sports</th>
                <th>Disability</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </div>
    `;
    document.getElementById('contentArea').innerHTML = content;
  } catch (error) {
    alert('Error loading students');
  }
}

async function viewApplications() {
  try {
    const response = await fetch('/admin/applications');
    const applications = await response.json();
    
    let tableRows = applications.map(a => `
      <tr>
        <td>${a.student_name}</td>
        <td>${a.scholarship_name}</td>
        <td><span class="badge bg-${a.status === 'APPROVED' ? 'success' : a.status === 'REJECTED' ? 'danger' : 'warning'}">${a.status}</span></td>
        <td>${new Date(a.applied_date).toLocaleDateString()}</td>
        <td>
          <button class="btn btn-sm btn-success" onclick="updateApplicationStatus(${a.application_id}, 'APPROVED')">Approve</button>
          <button class="btn btn-sm btn-danger" onclick="updateApplicationStatus(${a.application_id}, 'REJECTED')">Reject</button>
        </td>
      </tr>
    `).join('');
    
    const content = `
      <div class="card mt-3">
        <div class="card-header"><h5>All Applications</h5></div>
        <div class="card-body">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>Student</th>
                <th>Scholarship</th>
                <th>Status</th>
                <th>Applied Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </div>
    `;
    document.getElementById('contentArea').innerHTML = content;
  } catch (error) {
    alert('Error loading applications');
  }
}

async function updateApplicationStatus(id, status) {
  try {
    const response = await fetch(`/admin/applications/${id}/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    
    const result = await response.json();
    if (response.ok) {
      alert(`Application ${status.toLowerCase()}!`);
      viewApplications();
    } else {
      alert(result.error || 'Error updating status');
    }
  } catch (error) {
    alert('Error updating status');
  }
}

function showAddProvider() {
  const content = `
    <div class="card mt-3">
      <div class="card-header"><h5>Add Provider</h5></div>
      <div class="card-body">
        <form onsubmit="addProvider(event)">
          <div class="mb-3">
            <label class="form-label">Name</label>
            <input type="text" class="form-control" id="providerName" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Type</label>
            <input type="text" class="form-control" id="providerType">
          </div>
          <div class="mb-3">
            <label class="form-label">Contact Email</label>
            <input type="email" class="form-control" id="providerEmail">
          </div>
          <button type="submit" class="btn btn-success">Add Provider</button>
        </form>
      </div>
    </div>
  `;
  document.getElementById('contentArea').innerHTML = content;
}

async function addProvider(event) {
  event.preventDefault();
  
  const data = {
    name: document.getElementById('providerName').value,
    type: document.getElementById('providerType').value,
    contact_email: document.getElementById('providerEmail').value
  };
  
  try {
    const response = await fetch('/admin/providers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    const result = await response.json();
    if (response.ok) {
      alert('Provider added successfully!');
      document.getElementById('contentArea').innerHTML = '';
    } else {
      alert(result.error || 'Error adding provider');
    }
  } catch (error) {
    alert('Error adding provider');
  }
}

async function fetchProviders() {
  try {
    // Fetch providers from admin endpoint or create a providers endpoint
    // For now, return empty array - providers should be added via admin panel first
    return [];
  } catch (error) {
    return [];
  }
}

