document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('action-btn');
    const input = document.getElementById('msg-input');

    const updateState = () => {
        const perm = Notification.permission;
        if (perm === 'granted') {
            btn.textContent = 'Send Notification';
            btn.disabled = false;
        } else if (perm === 'denied') {
            btn.textContent = 'Permission Denied (reset in settings)';
            btn.disabled = true;
        } else {
            btn.textContent = 'Enable Notifications';
            btn.disabled = false;
        }
    };

    btn.onclick = async () => {
        if (Notification.permission !== 'granted') {
            const permission = await Notification.requestPermission();
            updateState();
            if (permission === 'granted') {
                new Notification("Enabled!", { body: "You can now send messages." });
            }
        } else {
            const text = input.value.trim() || "Type your notification first";
            new Notification("New Message", { 
                body: text,
            });
        }
    };
    updateState();
});