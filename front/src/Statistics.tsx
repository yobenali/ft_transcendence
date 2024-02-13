import React from 'react';
import Chart from 'chart.js/auto';

const Statistics = ({ user }) => {
  // Dummy data for demonstration
  const matchesPlayed = 50;
  const matchesWon = 30;
  const matchesLost = matchesPlayed - matchesWon;

  // Calculate win rate
  const winRate = (matchesWon / matchesPlayed) * 100;

  React.useEffect(() => {
    const ctx = document.getElementById('winRateChart');
    new Chart(ctx, {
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
          {user ? user.name : ""}
        </li>
    <canvas id="winRateChart" width="200" height="200"></canvas>
        <li className="userlist">Matches Played: {matchesPlayed}</li>
        <li className="userlist">Matches Won: {matchesWon}</li>
        <li className="userlist">Matches Lost: {matchesLost}</li>
      </ul>
    </div>
  );
};

export default Statistics;
