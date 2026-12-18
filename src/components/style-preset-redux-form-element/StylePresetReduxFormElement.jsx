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

const DEFAULT_PRESET = 'classic';
const PRESET_ORDER = ['classic', 'modern'];
const PRESET_COPY = {
  classic: {
    title: LOCALIZATION.STYLE_PRESET_CLASSIC_NAME,
    tag: LOCALIZATION.STYLE_PRESET_DEFAULT_TAG,
    description: LOCALIZATION.STYLE_PRESET_CLASSIC_DESCRIPTION,
  },
  modern: {
    title: LOCALIZATION.STYLE_PRESET_MODERN_NAME,
    tag: LOCALIZATION.STYLE_PRESET_PLAN_TAG,
    isPlan: true,
    description: LOCALIZATION.STYLE_PRESET_MODERN_DESCRIPTION,
    points: [
      LOCALIZATION.STYLE_PRESET_MODERN_POINT_SCREENS,
      LOCALIZATION.STYLE_PRESET_MODERN_POINT_MENUS,
      LOCALIZATION.STYLE_PRESET_MODERN_POINT_CARRY_OVER,
    ],
  },
};

/**
 * A form field that picks the app's style preset from option cards, each with
 * real app screenshots of that look. It renders a dropdown property (value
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
    onSelect: PropTypes.func,
    lockedPresets: PropTypes.arrayOf(PropTypes.string),
    renderNotice: PropTypes.func,
  };

  static defaultProps = {
    valueKey: 'dropdownValue',
    options: ['classic', 'modern'],
    lockedPresets: [],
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
   * Returns the options this field can draw, Classic first.
   *
   * @returns {string[]}
   */
  getPresets() {
    const { options } = this.props;

    return _.filter(PRESET_ORDER, preset => _.includes(options, preset));
  }

  /**
   * Commits a preset to the field, saving `{ [valueKey]: preset }`.
   *
   * @param {string} preset The preset name.
   */
  applyPreset(preset) {
    const { field, valueKey } = this.props;

    field.onChange({ [valueKey]: preset });
  }

  /**
   * Handles picking a card by passing its preset on to `selectPreset`.
   *
   * @param {Object} event The radio change event.
   */
  handleChange(event) {
    this.selectPreset(event.target.value);
  }

  /**
   * Selects a preset, the same way picking its card does. Picking the selected
   * preset does nothing. With an `onSelect` prop the host decides: it gets the
   * preset and an `apply` function that commits it. Without one the preset is
   * committed right away.
   *
   * @param {string} preset The preset name.
   */
  selectPreset(preset) {
    const { onSelect } = this.props;

    if (preset === this.getSelectedPreset()) {
      return;
    }

    if (_.isFunction(onSelect)) {
      onSelect(preset, () => this.applyPreset(preset));
      return;
    }

    this.applyPreset(preset);
  }

  /**
   * Renders one option card: a real radio input, the preset's name, a short
   * description and its preview.
   *
   * @param {string} preset The preset name.
   * @returns {JSX.Element}
   */
  renderOption(preset) {
    const { elementId, localization, lockedPresets } = this.props;
    const { title, tag, isPlan, description, points } = PRESET_COPY[preset];
    const isLocked = _.includes(lockedPresets, preset);
    const titleId = `${elementId}-${preset}-title`;
    const descriptionId = `${elementId}-${preset}-description`;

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
          aria-describedby={descriptionId}
        />
        <div className="preset-option__body">
          <div className="preset-option__head">
            <span className="preset-option__dot" aria-hidden="true" />
            <span className="preset-option__title" id={titleId}>
              {t(title, localization)}
            </span>
            {tag && (
              <span
                className={classNames('preset-option__tag', {
                  'is-plan': isPlan,
                })}
              >
                {isLocked && (
                  <svg
                    className="preset-option__lock"
                    viewBox="0 0 16 16"
                    width="11"
                    height="11"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="7" width="10" height="7" rx="2" />
                    <path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2" />
                  </svg>
                )}
                {t(tag, localization)}
              </span>
            )}
          </div>
          <div className="preset-option__details" id={descriptionId}>
            <p className="preset-option__description">
              {t(description, localization)}
            </p>
            {!_.isEmpty(points) && (
              <ul className="preset-option__points">
                {_.map(points, point => (
                  <li className="preset-option__point" key={point}>
                    <span className="preset-option__tick" aria-hidden="true">
                      &#10003;
                    </span>
                    {t(point, localization)}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <PresetPreview preset={preset} />
        </div>
      </label>
    );
  }

  /**
   * Renders the host's notice under the cards, from the `renderNotice` prop.
   * Renders nothing when the prop is missing or returns nothing.
   *
   * @returns {JSX.Element|null}
   */
  renderNotice() {
    const { renderNotice } = this.props;

    if (!_.isFunction(renderNotice)) {
      return null;
    }

    const notice = renderNotice({
      selectedPreset: this.getSelectedPreset(),
      selectPreset: this.selectPreset,
    });

    if (_.isNil(notice) || notice === false) {
      return null;
    }

    return (
      <div className="style-preset-redux-form-element__notice">{notice}</div>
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
        {this.renderNotice()}
        {helpBlockText && <HelpBlock>{helpBlockText}</HelpBlock>}
      </FormGroup>
    );
  }
}
