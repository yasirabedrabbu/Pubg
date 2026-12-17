import React from 'react';
import {Img, staticFile} from 'remotion';

// "গল্প জোনাকি" brand mark — channel logo from public/brand/logo.webp
// (glowing firefly reading a red storybook on a night-blue disc).
export const BrandLogo: React.FC<{size?: number; uid?: string}> = ({size = 96}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      overflow: 'hidden',
      border: `${Math.max(2, Math.round(size * 0.04))}px solid #f3c64a`,
      boxShadow: '0 0 0 2px rgba(0,0,0,0.35)',
      flexShrink: 0,
      background: '#0b1633',
    }}
  >
    <Img src={staticFile('brand/logo.webp')} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
  </div>
);

export const BRAND_BN = 'গল্প জোনাকি';
export const BRAND_EN = 'Golpo Jonaki';
