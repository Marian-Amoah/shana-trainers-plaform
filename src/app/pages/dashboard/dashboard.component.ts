import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  public chartOptions: any;

  courses = [
    { name: 'UX Fundamentals', students: 48, rating: 4.8, progress: 72 },
    { name: 'Product Strategy', students: 32, rating: 4.6, progress: 58 },
    { name: 'Data Analytics', students: 56, rating: 4.9, progress: 84 },
    { name: 'Leadership 101', students: 24, rating: 4.5, progress: 45 }
  ];
  stats = [
    { label: 'Total Students', value: '1,284', change: '+12%', sub: 'from last month', icon: 'users' },
    { label: 'Active Courses', value: '8', change: '', sub: '2 drafts pending', icon: 'book' },
    { label: 'Completion Rate', value: '76%', change: '+4%', sub: 'from last month', icon: 'trending-up' },
    { label: 'Avg. Rating', value: '4.7', change: '★★★★★', sub: '', icon: 'award' }
  ];

  recentStudents = [
    { name: 'Alex Rivera', course: 'UX Fundamentals', initials: 'AR', progress: 87 },
    { name: 'Jordan Lee', course: 'Product Strategy', initials: 'JL', progress: 62 },
    { name: 'Casey Morgan', course: 'Data Analytics', initials: 'CM', progress: 95 },
    { name: 'Taylor Kim', course: 'UX Fundamentals', initials: 'TK', progress: 41 },
    { name: 'Riley Chen', course: 'Leadership 101', initials: 'RC', progress: 73 }
  ];
  
  sessions = [
    { title: 'UX Fundamentals — Module 5', date: 'Today', time: '2:00 PM', attendees: 24 },
    { title: 'Product Strategy Workshop', date: 'Tomorrow', time: '10:00 AM', attendees: 18 },
    { title: 'Data Analytics Q&A', date: 'Mar 2', time: '3:30 PM', attendees: 31 },
    { title: 'Leadership 101 — Final Review', date: 'Mar 4', time: '1:00 PM', attendees: 15 }
  ];
  
  ngOnInit(): void {
  }

  constructor() {
    this.chartOptions = {
      series: [
        { name: "Enrollment", data: [120, 180, 250, 310, 280, 350, 420] },
        { name: "Completions", data: [80, 100, 150, 220, 200, 260, 310] }
      ],
      chart: { type: "area", height: 350, toolbar: { show: false }, zoom: { enabled: false } },
      colors: ["#0f172a", "#f59e0b"], // Dark Navy and Amber
      dataLabels: { enabled: false },
      stroke: { curve: "smooth", width: 3 },
      fill: {
        type: "gradient",
        gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.1, stops: [0, 90, 100] }
      },
      grid: { borderColor: "#f1f5f9", strokeDashArray: 4 },
      xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"] }
    };
  }

  // Helper for dynamic badge coloring based on progress
getBadgeColor(progress: number) {
  if (progress > 80) return '#ecfdf5'; // Light green
  if (progress > 50) return '#eff6ff'; // Light blue
  return '#fff1f2'; // Light red
}

getProgressTextColor(progress: number) {
  if (progress > 80) return '#10b981'; // Green
  if (progress > 50) return '#3b82f6'; // Blue
  return '#f43f5e'; // Red
}
}
