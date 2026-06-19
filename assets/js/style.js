const q = (id) => document.getElementById(id); // دالة مختصرة لجلب العناصر

q("search-button").onclick = async () => {
    const user = q("search-input").value.trim();
    if (!user) return (q("error-message").innerHTML = "Enter Username!");

    try {
        const res = await fetch(`https://api.github.com/users/${user}`);
        const data = await res.json();

        if (res.status === 404) {
            q("user-data").style.display = "none";
            return (q("error-message").innerHTML = "User Not Found!");
        }

        q("error-message").innerHTML = "";
        q("user-data").style.display = "block";

        // حقن البيانات مرة واحدة (Profile)
        q("profile-info").innerHTML = `
            <img src="${data.avatar_url}" class="avatar mb-3" style="width:130px; border:3px solid var(--gold); border-radius:50%">
            <h3>${data.name || 'No Name'}</h3>
            <p class="text-light-50">@${data.login}</p>
            <a href="${data.html_url}" target="_blank" class="btn btn-outline-warning btn-sm">Profile</a>`;

        // جلب وحقن الريبوز (Repos) في سطرين
        const repoRes = await fetch(`https://api.github.com/users/${user}/repos?sort=created&per_page=5`);
        const repos = await repoRes.json();
        q("user-repos").innerHTML = repos.map(r => `
            <div class="repo-item p-2 mb-2 border-start border-warning border-3" style="background:rgba(212,175,55,0.1)">
                <a href="${r.html_url}" target="_blank" class="text-warning fw-bold text-decoration-none">${r.name}</a>
            </div>`).join('');

    } catch (e) {
        q("error-message").innerHTML = "Connection Error!";
    }
};

/* dark-theme */
const toggleBtn = document.getElementById('toggle-theme'), 
icon = toggleBtn.querySelector('i');

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
    icon.classList.replace("fa-moon", "fa-sun");
}

toggleBtn.onclick = () => {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    icon.classList.replace(isDark ? "fa-moon" : "fa-sun", isDark ? "fa-sun" : "fa-moon");
};