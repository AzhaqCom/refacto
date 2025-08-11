import React, { useRef, useEffect } from 'react';
import { useCombatContext } from '../../contexts/CombatContext';

const CombatLog = () => {
  const logRef = useRef();
  const { state } = useCombatContext();

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [state.logs]);

  return (
    <div className="combat-log" ref={logRef}>
      {state.logs?.map((log, index) => (
        <div key={index} className={`log-entry ${log.type}`}>
          {log.message}
        </div>
      ))}
    </div>
  );
};

export default CombatLog;