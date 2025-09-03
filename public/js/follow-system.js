// Toggle follow/unfollow system
async function toggleFollow(userId, button) {
    try {
        const response = await fetch('/api/follow/toggle', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: userId })
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Update all follow buttons for this user across the page
            const allFollowButtons = document.querySelectorAll(`[data-user-id="${userId}"]`);
            
            allFollowButtons.forEach(btn => {
                if (data.action === 'followed') {
                    btn.textContent = 'Following';
                    btn.classList.remove('btn-outline-primary');
                    btn.classList.add('btn-primary', 'following');
                    btn.disabled = false;
                } else if (data.action === 'unfollowed') {
                    btn.textContent = 'Follow';
                    btn.classList.remove('btn-primary', 'following', 'btn-secondary', 'requested');
                    btn.classList.add('btn-outline-primary');
                    btn.disabled = false;
                } else if (data.action === 'requested') {
                    btn.textContent = 'Requested';
                    btn.classList.remove('btn-outline-primary', 'btn-primary', 'following');
                    btn.classList.add('btn-secondary', 'requested');
                    btn.disabled = true;
                }
            });
            
            // Update followers count if on profile page
            if (data.action === 'followed') {
                updateFollowerCount(1);
            } else if (data.action === 'unfollowed') {
                updateFollowerCount(-1);
            }
        }
    } catch (error) {
        console.error('Follow error:', error);
    }
}

// Helper function to update follower count on profile page
function updateFollowerCount(change) {
    const followersElement = document.querySelector('a[href*="/followers"] .fw-bold');
    if (followersElement) {
        const currentCount = parseInt(followersElement.textContent);
        followersElement.textContent = currentCount + change;
    }
}

// Update follow button states on page load
document.addEventListener('DOMContentLoaded', function() {
    const followButtons = document.querySelectorAll('.follow-btn, [data-user-id]');
    followButtons.forEach(button => {
        button.addEventListener('click', function() {
            const userId = this.dataset.userId;
            if (userId) {
                toggleFollow(userId, this);
            }
        });
    });
});