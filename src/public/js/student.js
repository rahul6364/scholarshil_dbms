// Student Dashboard JavaScript

async function viewProfile() {
  try {
    const response = await fetch('/student/profile');
    const profile = await response.json();
    
    const content = `
      <div class="card mt-3">
        <div class="card-header"><h5>My Profile</h5></div>
        <div class="card-body">
          <p><strong>Name:</strong> ${profile.name || 'N/A'}</p>
          <p><strong>Email:</strong> ${profile.email || 'N/A'}</p>
          <p><strong>Gender:</strong> ${profile.gender || 'N/A'}</p>
          <p><strong>Community:</strong> ${profile.community || 'N/A'}</p>
          <p><strong>Income:</strong> ₹${profile.income || 'N/A'}</p>
          <p><strong>Percentage:</strong> ${profile.percentage || 'N/A'}%</p>
          <p><strong>Sports:</strong> ${profile.sports ? 'Yes' : 'No'}</p>
          <p><strong>Disability:</strong> ${profile.disability ? 'Yes' : 'No'}</p>
        </div>
      </div>
    `;
    document.getElementById('contentArea').innerHTML = content;
  } catch (error) {
    alert('Error loading profile');
  }
}

async function viewAllScholarships() {
  try {
    const response = await fetch('/student/scholarships');
    const scholarships = await response.json();
    
    let tableRows = scholarships.map(s => `
      <tr>
        <td>${s.name}</td>
        <td>${s.provider_name || 'N/A'}</td>
        <td>₹${s.amount || 'N/A'}</td>
        <td>${s.deadline || 'N/A'}</td>
        <td><button class="btn btn-sm btn-primary" onclick="applyForScholarship(${s.scholarship_id})">Apply</button></td>
      </tr>
    `).join('');
    
    const content = `
      <div class="card mt-3">
        <div class="card-header"><h5>All Scholarships</h5></div>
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

async function viewRecommended() {
  try {
    const response = await fetch('/api/recommend');
    const recommendations = await response.json();
    
    if (recommendations.length === 0) {
      document.getElementById('contentArea').innerHTML = '<div class="alert alert-info">No recommendations found based on your profile.</div>';
      return;
    }
    
    let tableRows = recommendations.map(r => `
      <tr>
        <td>${r.name}</td>
        <td>${r.provider || 'N/A'}</td>
        <td>₹${r.amount || 'N/A'}</td>
      </tr>
    `).join('');
    
    const content = `
      <div class="card mt-3">
        <div class="card-header"><h5>Recommended Scholarships</h5></div>
        <div class="card-body">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>Name</th>
                <th>Provider</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </div>
    `;
    document.getElementById('contentArea').innerHTML = content;
  } catch (error) {
    alert('Error loading recommendations');
  }
}

async function viewApplications() {
  try {
    const response = await fetch('/student/applications');
    const applications = await response.json();
    
    if (applications.length === 0) {
      document.getElementById('contentArea').innerHTML = '<div class="alert alert-info">No applications found.</div>';
      return;
    }
    
    let tableRows = applications.map(a => `
      <tr>
        <td>${a.scholarship_name}</td>
        <td>${a.provider_name || 'N/A'}</td>
        <td><span class="badge bg-${a.status === 'APPROVED' ? 'success' : a.status === 'REJECTED' ? 'danger' : 'warning'}">${a.status}</span></td>
        <td>${new Date(a.applied_date).toLocaleDateString()}</td>
      </tr>
    `).join('');
    
    const content = `
      <div class="card mt-3">
        <div class="card-header"><h5>My Applications</h5></div>
        <div class="card-body">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>Scholarship</th>
                <th>Provider</th>
                <th>Status</th>
                <th>Applied Date</th>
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

async function applyForScholarship(scholarshipId) {
  if (!confirm('Apply for this scholarship?')) return;
  
  try {
    const response = await fetch('/student/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scholarship_id: scholarshipId })
    });
    
    const result = await response.json();
    if (response.ok) {
      alert('Application submitted successfully!');
      viewApplications();
    } else {
      alert(result.error || 'Error submitting application');
    }
  } catch (error) {
    alert('Error submitting application');
  }
}

function showFeedbackForm() {
  const content = `
    <div class="card mt-3">
      <div class="card-header"><h5>Submit Feedback</h5></div>
      <div class="card-body">
        <form onsubmit="submitFeedback(event)">
          <div class="mb-3">
            <label class="form-label">Rating (1-5)</label>
            <input type="number" class="form-control" min="1" max="5" id="rating" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Comment</label>
            <textarea class="form-control" id="comment" rows="3"></textarea>
          </div>
          <button type="submit" class="btn btn-primary">Submit</button>
        </form>
      </div>
    </div>
  `;
  document.getElementById('contentArea').innerHTML = content;
}

async function submitFeedback(event) {
  event.preventDefault();
  
  const rating = document.getElementById('rating').value;
  const comment = document.getElementById('comment').value;
  
  try {
    const response = await fetch('/student/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating, comment })
    });
    
    const result = await response.json();
    if (response.ok) {
      alert('Feedback submitted successfully!');
      document.getElementById('contentArea').innerHTML = '';
    } else {
      alert(result.error || 'Error submitting feedback');
    }
  } catch (error) {
    alert('Error submitting feedback');
  }
}

