import React from 'react';
import PropTypes from 'prop-types';

const COLOR_MAP = {
  indigo: {
    border: 'border-indigo-500',
    bg: 'bg-indigo-100',
    text: 'text-indigo-600',
  },
  green: {
    border: 'border-green-500',
    bg: 'bg-green-100',
    text: 'text-green-600',
  },
  violet: {
    border: 'border-violet-500',
    bg: 'bg-violet-100',
    text: 'text-violet-600',
  },
  orange: {
    border: 'border-orange-500',
    bg: 'bg-orange-100',
    text: 'text-orange-600',
  },
};

function StatCard({ title, value, icon, color = 'indigo' }) {
  const palette = COLOR_MAP[color] || COLOR_MAP.indigo;

  return (
    <div
      className={`rounded-xl bg-white shadow-md border-l-4 ${palette.border} p-6 flex items-center gap-4`}
    >
      <div
        className={`w-12 h-12 rounded-full ${palette.bg} ${palette.text} flex items-center justify-center text-xl flex-shrink-0`}
        aria-hidden="true"
      >
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

StatCard.propTypes = {
  title: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  icon: PropTypes.string,
  color: PropTypes.string,
};

export default StatCard;
