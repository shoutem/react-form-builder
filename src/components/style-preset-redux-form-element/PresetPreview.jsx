import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import classicHome from './assets/classic-home.jpg';
import modernHome from './assets/modern-home.jpg';
import modernWidgets from './assets/modern-widgets.jpg';
import modernDetails from './assets/modern-details.jpg';

const SCREENSHOTS = {
  classic: [{ src: classicHome }],
  modern: [
    { src: modernWidgets, side: 'left' },
    { src: modernHome },
    { src: modernDetails, side: 'right' },
  ],
};

/**
 * Real app screenshots in dark phone frames. Classic shows one phone, Modern
 * shows three: the home screen in front with a widgets screen and a details
 * screen tilted behind it. It is decorative (hidden from assistive
 * technology), so the images have an empty alt.
 *
 * @param {string} preset The preset to draw, `modern` or `classic`.
 * @returns {JSX.Element}
 */
export default function PresetPreview({ preset }) {
  return (
    <div className="preset-preview" data-preset={preset} aria-hidden="true">
      {SCREENSHOTS[preset].map(({ src, side }) => (
        <div
          key={src}
          className={classNames('preset-preview__phone', {
            [`is-side-${side}`]: !!side,
          })}
        >
          <img className="preset-preview__image" src={src} alt="" />
        </div>
      ))}
    </div>
  );
}

PresetPreview.propTypes = {
  preset: PropTypes.oneOf(['modern', 'classic']).isRequired,
};
