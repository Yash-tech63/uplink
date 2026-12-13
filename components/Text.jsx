import { Fragment } from 'react';

export const Chars = ({ text }) =>
  text.split(' ').map((w, i) => (
    <Fragment key={i}>
      <span className="inline-block whitespace-nowrap">
        {[...w].map((c, j) => (
          <span key={j} className="ch inline-block">
            {c}
          </span>
        ))}
      </span>{' '}
    </Fragment>
  ));

export const Words = ({ text }) =>
  text.split(' ').map((w, i) => (
    <Fragment key={i}>
      <span className="scrub-word">{w}</span>{' '}
    </Fragment>
  ));
