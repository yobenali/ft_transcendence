import React from 'react';
import Chart from 'chart.js/auto';

const Statistics = ({ user }) => {
  const { wins, loses, match } = user || {};
  console.log("user object", user);
  
  const winRate = match !== 0 ? (wins / match) * 100 : 0;

  React.useEffect(() => {
    const ctx = document.getElementById('winRateChart');
    if (Chart.instances.length > 0) {
      Chart.instances.forEach(chart => chart.destroy());
    }
    if (ctx) {
      const chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Won', 'Lost'],
          datasets: [{
            label: 'Win Rate',
            data: [winRate, 100 - winRate],
            backgroundColor: [
              'rgba(75, 192, 192, 0.5)',
              'rgba(255, 99, 132, 0.5)'
            ],
            borderColor: [
              'rgba(75, 192, 192, 1)',
              'rgba(255, 99, 132, 1)'
            ],
            borderWidth: 1
          }]
        }
      });
      return () => {
        chart.destroy();
      };
    }
  }, [winRate]);
  

  return (
    <div className="Statistics">
      <header className="_Statistics">Statistics</header>
      <ul className="leader">
        <li className="userlist">
          <img
            src={user ? user.image : ""}
            alt="User"
            style={{ width: "50px", borderRadius: "50px" }}
          />
          {user ? user.login : ""}
        </li>
    <canvas id="winRateChart" width="200" height="200"></canvas>
        <li className="userlist">Matches Played: {match}</li>
        <li className="userlist">Matches Won: {wins}</li>
        <li className="userlist">Matches Lost: {loses}</li>
      </ul>
    </div>
  );
};

export default Statistics;
