'use client';

import { useState } from 'react';

const stages = ['To do', 'In progress', 'Done'];
const tasks = [
  { title: 'Review onboarding flow', team: 'Design', stage: 0 },
  { title: 'Write release notes', team: 'Product', stage: 0 },
  { title: 'Test workspace settings', team: 'Engineering', stage: 1 },
  { title: 'Prepare help center', team: 'Content', stage: 1 },
  { title: 'Set up project board', team: 'Planning', stage: 2 },
];

export function BoardPreview() {
  const [stage, setStage] = useState(0);
  return (
    <section
      className="site-preview-wrap"
      id="demo"
      aria-label="Interactive board demo"
    >
      <div className="site-preview">
        <div className="site-preview-heading">
          <strong>Launch board</strong>
          <span>Interactive demo</span>
        </div>
        <div className="site-preview-controls">
          <p role="status">
            {stage === 0
              ? 'Move the onboarding task to start work.'
              : `Review onboarding flow moved to ${stages[stage]}.`}
          </p>
          {stage > 0 && (
            <button type="button" onClick={() => setStage(stage - 1)}>
              Undo
            </button>
          )}
          {stage < 2 && (
            <button type="button" onClick={() => setStage(stage + 1)}>
              Move to {stages[stage + 1]}
            </button>
          )}
        </div>
        <div className="site-preview-board">
          {stages.map((name, index) => {
            const items = tasks.filter(
              (task, i) => (i === 0 ? stage : task.stage) === index,
            );
            return (
              <div className="site-preview-column" key={name}>
                <div className="site-preview-column-heading">
                  <b>{name}</b>
                  <span>{items.length}</span>
                </div>
                {items.map((task) => (
                  <div className="site-preview-task" key={task.title}>
                    <small>{task.team}</small>
                    <strong>{task.title}</strong>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
