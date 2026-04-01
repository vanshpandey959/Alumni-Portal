import React from 'react';
import { getInitials, getAvatarColor } from '../../utils/helpers';

const Avatar = ({ user, size = 'md', className = '' }) => {
  const sizeMap = {
    xs:  'w-7 h-7 text-xs',
    sm:  'w-9 h-9 text-sm',
    md:  'w-11 h-11 text-base',
    lg:  'w-16 h-16 text-xl',
    xl:  'w-24 h-24 text-3xl',
  };

  const sizeClass = sizeMap[size] || sizeMap.md;
  const initials = getInitials(user?.name);
  const colorClass = getAvatarColor(user?.name || '');

  if (user?.profilePicture) {
    return (
      <img
        src={user.profilePicture}
        alt={user.name}
        className={`${sizeClass} rounded-full object-cover flex-shrink-0 ${className}`}
      />
    );
  }

  return (
    <div className={`${sizeClass} ${colorClass} rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0 ${className}`}>
      {initials}
    </div>
  );
};

export default Avatar;