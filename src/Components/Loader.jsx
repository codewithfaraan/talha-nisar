import React, { useState, useEffect } from 'react';
import styled, { keyframes, css, createGlobalStyle } from 'styled-components';

const LockStyles = createGlobalStyle`
  body {
    overflow: hidden !important;
  }
  *:not([data-loader]):not([data-loader] *) {
    animation-play-state: paused !important;
    transition: none !important;
  }
`;

const Loader = ({ duration = 2500, onComplete }) => {
  const [leaving, setLeaving] = useState(false);
  const [gone,    setGone]    = useState(false);

  useEffect(() => {
    const leaveTimer = setTimeout(() => setLeaving(true), duration);

    const goneTimer = setTimeout(() => {
      setGone(true);
      if (onComplete) onComplete();
    }, duration + 800);

    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(goneTimer);
    };
  }, [duration, onComplete]);

  if (gone) return null;

  return (
    <>
      <LockStyles />
      <Overlay $leaving={leaving} data-loader>
        <LoaderRing data-loader>
          <div className="loader__inner" />
          <div className="loader__orbit">
            <div className="loader__dot" />
            <div className="loader__dot" />
            <div className="loader__dot" />
            <div className="loader__dot" />
          </div>
        </LoaderRing>
      </Overlay>
    </>
  );
};

const spinCW    = keyframes`to { transform: rotate(360deg); }`;
const spinCCW   = keyframes`to { transform: rotate(-360deg); }`;
const pulse     = keyframes`
  0%, 100% { transform: translate(-50%, -50%) scale(1); }
  50%       { transform: translate(-50%, -50%) scale(1.2); }
`;
const orbitSpin = keyframes`to { transform: rotate(360deg); }`;
const slideUp   = keyframes`
  from { transform: translateY(0); }
  to   { transform: translateY(-100%); }
`;

const Overlay = styled.div.attrs(() => ({ 'data-loader': true }))`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #0e0e0f;
  display: flex;
  align-items: center;
  justify-content: center;
  animation-play-state: running !important;

  ${({ $leaving }) =>
    $leaving &&
    css`
      animation: ${slideUp} 0.8s cubic-bezier(0.76, 0, 0.24, 1) forwards !important;
    `}
`;

const LoaderRing = styled.div.attrs(() => ({ 'data-loader': true }))`
  position: relative;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255,255,255,0.05) 30%, transparent 70%);
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 4px solid transparent;
    border-top-color: rgba(255,255,255,0.6);
    animation: ${spinCW} 2s linear infinite !important;
    animation-play-state: running !important;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 10%;
    border-radius: 50%;
    background: conic-gradient(from 90deg, rgba(255,255,255,0.2), transparent);
    filter: blur(2px);
    animation: ${spinCCW} 1.5s linear infinite !important;
    animation-play-state: running !important;
  }

  .loader__inner {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 28px;
    height: 28px;
    background: rgba(255,255,255,0.9);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 15px rgba(255,255,255,0.6);
    animation: ${pulse} 1s ease-in-out infinite !important;
    animation-play-state: running !important;
  }

  .loader__orbit {
    position: absolute;
    inset: 0;
    animation: ${orbitSpin} 3s linear infinite !important;
    animation-play-state: running !important;
  }

  .loader__dot {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 8px;
    height: 8px;
    background: rgba(255,255,255,0.8);
    border-radius: 50%;
  }
  .loader__dot:nth-child(1) { transform: rotate(0deg)   translate(55px); }
  .loader__dot:nth-child(2) { transform: rotate(90deg)  translate(55px); }
  .loader__dot:nth-child(3) { transform: rotate(180deg) translate(55px); }
  .loader__dot:nth-child(4) { transform: rotate(270deg) translate(55px); }
`;

export default Loader;
