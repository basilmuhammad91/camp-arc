import React, { useState, useEffect } from 'react';

interface MessageTimeProps{
    timeStamp: string;
}

const MessageTimestamp: React.FC<MessageTimeProps> = ({ timeStamp }) => {
  const [daysPassed, setDaysPassed] = useState(0);

  useEffect(() => {
    const updateDaysPassed = () => {
      const now = new Date();
      const messageTime = new Date(timeStamp);
      const timeDifference = now.getTime() - messageTime.getTime();
      const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

      setDaysPassed(days);
    };

    // Update days passed initially and then every minute
    updateDaysPassed();
    const intervalId = setInterval(updateDaysPassed, 60 * 1000);

    // Cleanup the interval on component unmount
    return () => clearInterval(intervalId);
  }, [timeStamp]);

  return (
    <div>
      <p>{daysPassed === 0 ? 'Today' : `${daysPassed} day(s) ago`}</p>
    </div>
  );
};

export default MessageTimestamp;
