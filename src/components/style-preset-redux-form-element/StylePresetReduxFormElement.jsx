import React, { Component } from 'react';
import PropTypes from 'prop-types';
import autoBindReact from 'auto-bind/react';
import _ from 'lodash';
import { HelpBlock, ControlLabel, FormGroup } from 'react-bootstrap';
import classNames from 'classnames';
import t from '../../i18n';
import LOCALIZATION from '../../localization';
import { fieldInError } from '../services';
import PresetPreview from './PresetPreview';
import './style.scss';

const DEFAULT_PRESET = 'modern';
const PRESET_COPY = {
  modern: {
    title: LOCALIZATION.STYLE_PRESET_MODERN_NAME,
    tag: LOCALIZATION.STYLE_PRESET_DEFAULT_TAG,
    points: [
      LOCALIZATION.STYLE_PRESET_MODERN_POINT_1,
      LOCALIZATION.STYLE_PRESET_MODERN_POINT_2,
      LOCALIZATION.STYLE_PRESET_MODERN_POINT_3,
    ],
  },
  classic: {
    title: LOCALIZATION.STYLE_PRESET_CLASSIC_NAME,
    points: [
      LOCALIZATION.STYLE_PRESET_CLASSIC_POINT_1,
      LOCALIZATION.STYLE_PRESET_CLASSIC_POINT_2,
      LOCALIZATION.STYLE_PRESET_CLASSIC_POINT_3,
    ],
  },
};

/**
 * A form field that picks the app's style preset from option cards, each with
 * a phone-shaped preview of that look. It renders a dropdown property (value
 * `{ [valueKey]: 'modern' | 'classic' }`) as a radio group, so the saved value
 * has the same shape as the plain dropdown's. Options without a known preview
 * are skipped; a missing or unknown value shows the default preset as selected.
 */
export default class StylePresetReduxFormElement extends Component {
  static propTypes = {
    elementId: PropTypes.string,
    name: PropTypes.string,
    field: PropTypes.object,
    helpText: PropTypes.string,
    className: PropTypes.string,
    valueKey: PropTypes.string,
    options: PropTypes.arrayOf(PropTypes.string),
    localization: PropTypes.object,
  };

  static defaultProps = {
    valueKey: 'dropdownValue',
    options: ['modern', 'classic'],
  };

  constructor(props) {
    super(props);
    autoBindReact(this);
  }

  /**
   * Returns the selected preset: the field's value when it is one of the
   * known options, otherwise the default preset.
   *
   * @returns {string}
   */
  getSelectedPreset() {
    const { field, valueKey } = this.props;
    const value = _.get(field, ['value', valueKey]);

    return _.includes(this.getPresets(), value) ? value : DEFAULT_PRESET;
  }

  /**
   * Returns the options this field can draw, in schema order.
   *
   * @returns {string[]}
   */
  getPresets() {
    const { options } = this.props;

    return _.filter(options, option => _.has(PRESET_COPY, option));
  }

  handleChange(event) {
    const { field, valueKey } = this.props;

    field.onChange({ [valueKey]: event.target.value });
  }

  /**
   * Renders one option card: a real radio input, the preset's name, its
   * preview and a short list of what the preset does.
   *
   * @param {string} preset The preset name.
   * @returns {JSX.Element}
   */
  renderOption(preset) {
    const { elementId, localization } = this.props;
    const { title, tag, points } = PRESET_COPY[preset];
    const titleId = `${elementId}-${preset}-title`;
    const pointsId = `${elementId}-${preset}-points`;

    return (
      <label className="preset-option" key={preset}>
        <input
          className="preset-option__input"
          type="radio"
          name={elementId}
          value={preset}
          checked={this.getSelectedPreset() === preset}
          onChange={this.handleChange}
          aria-labelledby={titleId}
          aria-describedby={pointsId}
        />
        <div className="preset-option__body">
          <div className="preset-option__head">
            <span className="preset-option__dot" aria-hidden="true" />
            <span className="preset-option__title" id={titleId}>
              {t(title, localization)}
            </span>
            {tag && (
              <span className="preset-option__tag">{t(tag, localization)}</span>
            )}
          </div>
          <PresetPreview preset={preset} />
          <ul className="preset-option__points" id={pointsId}>
            {_.map(points, point => (
              <li key={point}>{t(point, localization)}</li>
            ))}
          </ul>
        </div>
      </label>
    );
  }

  render() {
    const { field, name, elementId, helpText, className } = this.props;

    const classes = classNames('style-preset-redux-form-element', className);
    const isError = fieldInError(field);
    const helpBlockText = isError ? field.error : helpText;

    return (
      <FormGroup
        className={classes}
        controlId={elementId}
        validationState={isError ? 'error' : 'success'}
      >
        {name && <ControlLabel>{name}</ControlLabel>}
        <fieldset className="style-preset-redux-form-element__options">
          <legend className="style-preset-redux-form-element__legend">
            {name}
          </legend>
          {_.map(this.getPresets(), this.renderOption)}
        </fieldset>
        {helpBlockText && <HelpBlock>{helpBlockText}</HelpBlock>}
      </FormGroup>
    );
  }
}
