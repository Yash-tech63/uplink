import { Fragment } from 'react';
export const Chars = ({ text }) => text.split(' ').map((w, i) => (
  <Fragment key={i}><span style={{ whiteSpace: 'nowrap' }}>{[...w].map((c, j) => <span key={j} className="ch">{c}</span>)}</span>{' '}</Fragment>));
export const Words = ({ text }) => text.split(' ').map((w, i) => <Fragment key={i}><span>{w}</span>{' '}</Fragment>);
