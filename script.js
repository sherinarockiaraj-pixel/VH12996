const TYPE_WEIGHT = {
    "Placement": 3,
    "Result": 2,
    "Event": 1
};

let allNotifications = [];

function getPriorityScore(n) {
    const weight = TYPE_WEIGHT[n.Type] || 0;
    const time = new Date(n.Timestamp).getTime();
    return weight * 1000000000000 + time;
}

function updateTopNotifications(newNotification) {
    allNotifications.push(newNotification);

    allNotifications.sort((a, b) => getPriorityScore(b) - getPriorityScore(a));

    allNotifications = allNotifications.slice(0, 10);

    display();
}

function display() {
    const list = document.getElementById("notificationList");
    list.innerHTML = "";

    allNotifications.forEach((n, i) => {
        const li = document.createElement("li");
        li.textContent = `${i + 1}. [${n.Type}] ${n.Message} - ${n.Timestamp}`;
        list.appendChild(li);
    });
}

function simulateIncomingData() {
    const sampleData = [
        { Type: "Placement", Message: "Google hiring", Timestamp: new Date().toISOString() },
        { Type: "Result", Message: "Semester result", Timestamp: new Date().toISOString() },
        { Type: "Event", Message: "Tech Fest", Timestamp: new Date().toISOString() }
    ];

    setInterval(() => {
        const random = sampleData[Math.floor(Math.random() * sampleData.length)];
        updateTopNotifications({
            ...random,
            Timestamp: new Date().toISOString()
        });
    }, 2000); // every 2 seconds
}

simulateIncomingData();