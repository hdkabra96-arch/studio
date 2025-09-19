
export const adminStats = [
  { name: "Total Users", value: "1", change: "+15.2%", changeType: "positive", href: "/admin/users" },
  { name: "Active Donations", value: "1", change: "+8.1%", changeType: "positive", href: "/admin" },
  { name: "Hospitals Registered", value: "1", change: "+3", changeType: "positive", href: "/admin/users" },
  { name: "Pending Verifications", value: "1", change: "-2", changeType: "negative", href: "/admin" },
];

export const hospitalStats = [
  { name: "Blood Units (A+)", value: "58", change: "-5", changeType: "negative" },
  { name: "Organs Needed", value: "12", change: "+2", changeType: "positive" },
  { name: "Active Donors Nearby", value: "156", change: "+12.5%", changeType: "positive" },
  { name: "Pending Matches", value: "4", change: "0", changeType: "neutral" },
];

export const donationTrends = [
  { month: "Jan", blood: 186, organ: 30 },
  { month: "Feb", blood: 205, organ: 45 },
  { month: "Mar", blood: 237, organ: 50 },
  { month: "Apr", blood: 203, organ: 60 },
  { month: "May", blood: 254, organ: 55 },
  { month: "Jun", blood: 234, organ: 70 },
];

export const recentActivities = [
    { id: "ACT001", user: "John Doe", type: "Donor Registration", status: "Verified", date: "2024-07-20" },
    { id: "ACT002", user: "City General Hospital", type: "Hospital Registration", status: "Pending", date: "2024-07-19" },
    { id: "ACT003", user: "Jane Smith", type: "Blood Donation", status: "Completed", date: "2024-07-19" },
    { id: "ACT004", user: "Downtown Medical", type: "Organ Request", status: "Fulfilled", date: "2024-07-18" },
    { id: "ACT005", user: "Mike Johnson", type: "Organ Pledge", status: "Pledged", date: "2024-07-17" },
];

export const pendingRequests = [
    { id: "REQ001", type: "Blood (O-)", patient: "Patient X", urgency: "High", date: "2024-07-21" },
    { id: "REQ002", type: "Kidney", patient: "Patient Y", urgency: "Medium", date: "2024-07-20" },
    { id: "REQ003", type: "Blood (B+)", patient: "Patient Z", urgency: "Low", date: "2024-07-19" },
];

export const recentMatches = [
    { id: "MATCH001", donor: "Emily White", type: "Liver", patient: "Patient A", status: "Approved", date: "2024-07-18" },
    { id: "MATCH002", donor: "David Green", type: "Blood (A+)", patient: "Patient B", status: "Completed", date: "2024-07-17" },
];

export const donationHistory = [
    { id: "DON001", type: "Blood", location: "City Blood Bank", date: "2024-05-15", certificate: true },
    { id: "DON002", type: "Pledged Organs", location: "N/A", date: "2024-01-10", certificate: false },
    { id: "DON003", type: "Blood", location: "Red Cross Camp", date: "2023-11-02", certificate: true },
];

export const nearbyLocations = [
    { id: "LOC001", name: "City General Hospital", type: "Hospital", distance: "2.5 miles", services: ["Blood", "Organ"] },
    { id: "LOC002", name: "Red Cross Donation Camp", type: "Camp", distance: "3.1 miles", services: ["Blood"] },
    { id: "LOC003", name: "Community Health Center", type: "Hospital", distance: "5.8 miles", services: ["Blood"] },
];

export const dummyHospitals = [
  { uid: 'hosp1', name: 'City General Hospital', email: 'contact@citygeneral.com', role: 'hospital', gender: 'n/a', createdAt: { seconds: 1722300000, nanoseconds: 0 } },
  { uid: 'hosp2', name: 'Mercy Medical Center', email: 'info@mercy.org', role: 'hospital', gender: 'n/a', createdAt: { seconds: 1722213600, nanoseconds: 0 } },
  { uid: 'hosp3', name: 'St. Jude\'s Hospital', email: 'support@stjude.com', role: 'hospital', gender: 'n/a', createdAt: { seconds: 1722127200, nanoseconds: 0 } },
  { uid: 'hosp4', name: 'Unity Health System', email: 'admin@unityhealth.com', role: 'hospital', gender: 'n/a', createdAt: { seconds: 1722040800, nanoseconds: 0 } },
  { uid: 'hosp5', name: 'Hopewell Clinic', email: 'reception@hopewell.com', role: 'hospital', gender: 'n/a', createdAt: { seconds: 1721954400, nanoseconds: 0 } },
  { uid: 'hosp6', name: 'Riverside Regional', email: 'contact@riverside.org', role: 'hospital', gender: 'n/a', createdAt: { seconds: 1721868000, nanoseconds: 0 } },
  { uid: 'hosp7', name: 'Northside Hospital', email: 'info@northside.com', role: 'hospital', gender: 'n/a', createdAt: { seconds: 1721781600, nanoseconds: 0 } },
  { uid: 'hosp8', name: 'PinnacleHealth', email: 'contact@pinnacle.com', role: 'hospital', gender: 'n/a', createdAt: { seconds: 1721695200, nanoseconds: 0 } },
  { uid: 'hosp9', name: 'Oakwood Medical', email: 'admin@oakwood.com', role: 'hospital', gender: 'n/a', createdAt: { seconds: 1721608800, nanoseconds: 0 } },
  { uid: 'hosp10', name: 'Baystate Health', email: 'support@baystate.com', role: 'hospital', gender: 'n/a', createdAt: { seconds: 1721522400, nanoseconds: 0 } },
];
