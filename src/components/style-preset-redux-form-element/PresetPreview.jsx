import React from 'react';
import PropTypes from 'prop-types';

/**
 * A skeleton sketch of an app screen in a phone frame, drawn with the shapes
 * of one style preset: cards or flat rows, chips, fields, buttons and the tab
 * bar. It is decorative (hidden from assistive technology) and shows shapes
 * only, so it never depends on the app's colors.
 *
 * @param {string} preset The preset to draw, `modern` or `classic`.
 * @returns {JSX.Element}
 */
export default function PresetPreview({ preset }) {
  return (
    <div className="preset-preview" data-preset={preset} aria-hidden="true">
      <div className="preset-preview__screen">
        <div className="preset-preview__header">
          <i
            className="preset-preview__bar is-strong"
            style={{ width: '30%' }}
          />
        </div>
        <div className="preset-preview__content">
          <div className="preset-preview__chips">
            <u className="is-on" />
            <u />
            <u />
          </div>
          <div className="preset-preview__card preset-preview__item">
            <div className="preset-preview__thumb" />
            <div className="preset-preview__lines">
              <i
                className="preset-preview__bar is-strong"
                style={{ width: '85%' }}
              />
              <i
                className="preset-preview__bar is-strong"
                style={{ width: '55%' }}
              />
              <i className="preset-preview__bar" style={{ width: '35%' }} />
            </div>
          </div>
          <div className="preset-preview__card preset-preview__item">
            <div className="preset-preview__thumb" />
            <div className="preset-preview__lines">
              <i
                className="preset-preview__bar is-strong"
                style={{ width: '70%' }}
              />
              <i
                className="preset-preview__bar is-strong"
                style={{ width: '60%' }}
              />
              <i className="preset-preview__bar" style={{ width: '30%' }} />
            </div>
          </div>
          <div className="preset-preview__card preset-preview__settings">
            <div>
              <span>
                <i
                  className="preset-preview__bar is-strong"
                  style={{ width: '50%' }}
                />
              </span>
              <i className="preset-preview__switch" />
            </div>
            <div>
              <span>
                <i
                  className="preset-preview__bar is-strong"
                  style={{ width: '40%' }}
                />
              </span>
              <i className="preset-preview__radio is-on" />
            </div>
            <div>
              <span>
                <i
                  className="preset-preview__bar is-strong"
                  style={{ width: '46%' }}
                />
              </span>
              <i className="preset-preview__radio" />
            </div>
          </div>
          <div className="preset-preview__form">
            <div className="preset-preview__field">
              <i className="preset-preview__bar" style={{ width: '45%' }} />
            </div>
            <div className="preset-preview__button">
              <i className="preset-preview__bar" style={{ width: '34%' }} />
            </div>
          </div>
        </div>
        <div className="preset-preview__tab-bar">
          <b className="is-on">
            <i />
          </b>
          <b>
            <i />
          </b>
          <b>
            <i />
          </b>
          <b>
            <i />
          </b>
        </div>
      </div>
    </div>
  );
}

PresetPreview.propTypes = {
  preset: PropTypes.oneOf(['modern', 'classic']).isRequired,
};
