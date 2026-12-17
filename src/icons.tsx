import React from 'react';
import {HugeiconsIcon} from '@hugeicons/react';
import {
  ArrowRight01FreeIcons,
  BellRingFreeIcons,
  Comment01FreeIcons,
  ThumbsUpFreeIcons,
  UserAdd01FreeIcons,
} from '@hugeicons/core-free-icons';

// Hugeicons wrapper — এক জায়গা থেকে সব CTA আইকন (stroke-rounded ফ্রি সেট)।
type IconProps = {size: number; color?: string; strokeWidth?: number};
const make = (icon: React.ComponentProps<typeof HugeiconsIcon>['icon']) =>
  ({size, color = '#fffaf0', strokeWidth = 2}: IconProps) => (
    <span style={{display: 'inline-flex', lineHeight: 0, flexShrink: 0}}>
      <HugeiconsIcon
        icon={icon}
        size={size}
        color={color}
        strokeWidth={strokeWidth}
        primaryColor={color}
        secondaryColor={color}
        disableSecondaryOpacity
      />
    </span>
  );

export const IconLike = make(ThumbsUpFreeIcons);
export const IconComment = make(Comment01FreeIcons);
export const IconFollow = make(UserAdd01FreeIcons);
export const IconSubscribe = make(BellRingFreeIcons);
export const IconArrowRight = make(ArrowRight01FreeIcons);
