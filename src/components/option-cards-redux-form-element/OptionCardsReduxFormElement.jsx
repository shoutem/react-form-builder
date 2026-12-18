import React, { Component } from 'react';
import PropTypes from 'prop-types';
import autoBindReact from 'auto-bind/react';
import _ from 'lodash';
import { HelpBlock, ControlLabel, FormGroup } from 'react-bootstrap';
import classNames from 'classnames';
import { fieldInError } from '../services';
import './style.scss';

/**
 * A form field that draws a dropdown property as a radio group of option
 * cards. The saved value has the same shape as the plain dropdown's
 * (`{ [valueKey]: option }`). What a card shows comes from the host through
 * `content`; an option without content shows only its name.
 */
export default class OptionCardsReduxFormElement extends Component {
  static propTypes = {
    elementId: PropTypes.string,
    name: PropTypes.string,
    field: PropTypes.object,
    helpText: PropTypes.string,
    className: PropTypes.string,
    valueKey: PropTypes.string,
    options: PropTypes.arrayOf(PropTypes.string),
    content: PropTypes.objectOf(
      PropTypes.shape({
        title: PropTypes.node,
        tag: PropTypes.node,
        highlightTag: PropTypes.bool,
        description: PropTypes.node,
        points: PropTypes.arrayOf(PropTypes.node),
        preview: PropTypes.node,
      }),
    ),
    order: PropTypes.arrayOf(PropTypes.string),
    defaultValue: PropTypes.string,
    onSelect: PropTypes.func,
    lockedOptions: PropTypes.arrayOf(PropTypes.string),
    renderNotice: PropTypes.func,
  };

  static defaultProps = {
    valueKey: 'dropdownValue',
    options: [],
    content: {},
    lockedOptions: [],
  };

  constructor(props) {
    super(props);
    autoBindReact(this);
  }

  /**
   * Returns the options to draw: the property's options, in the host's
   * `order` when one is given (options it doesn't list follow).
   *
   * @returns {string[]}
   */
  getOptions() {
    const { options, order } = this.props;

    if (_.isEmpty(order)) {
      return options;
    }

    const ordered = _.filter(order, option => _.includes(options, option));
    return _.union(ordered, options);
  }

  /**
   * Returns the selected option: the field's value when it is one of the
   * options, otherwise the host's `defaultValue`, otherwise the first option.
   *
   * @returns {string|undefined}
   */
  getSelectedOption() {
    const { field, valueKey, defaultValue } = this.props;
    const options = this.getOptions();
    const value = _.get(field, ['value', valueKey]);

    if (_.includes(options, value)) {
      return value;
    }

    return _.includes(options, defaultValue) ? defaultValue : _.head(options);
  }

  /**
   * Commits an option to the field, saving `{ [valueKey]: option }`.
   *
   * @param {string} option The option value.
   */
  applyOption(option) {
    const { field, valueKey } = this.props;

    field.onChange({ [valueKey]: option });
  }

  /**
   * Handles picking a card by passing its option on to `selectOption`.
   *
   * @param {Object} event The radio change event.
   */
  handleChange(event) {
    this.selectOption(event.target.value);
  }

  /**
   * Selects an option, the same way picking its card does. Picking the
   * selected option does nothing. With an `onSelect` prop the host decides: it
   * gets the option and an `apply` function that commits it. Without one the
   * option is committed right away.
   *
   * @param {string} option The option value.
   */
  selectOption(option) {
    const { onSelect } = this.props;

    if (option === this.getSelectedOption()) {
      return;
    }

    if (_.isFunction(onSelect)) {
      onSelect(option, () => this.applyOption(option));
      return;
    }

    this.applyOption(option);
  }

  /**
   * Renders one option card: a real radio input, the option's title and tag,
   * and the description, points and preview the host gave for it.
   *
   * @param {string} option The option value.
   * @returns {JSX.Element}
   */
  renderOption(option) {
    const { elementId, content, lockedOptions } = this.props;
    const optionContent = _.get(content, option, {});
    const { tag, highlightTag, description, points, preview } = optionContent;
    const title = optionContent.title || _.startCase(option);
    const isLocked = _.includes(lockedOptions, option);
    const hasDetails = !!description || !_.isEmpty(points);
    const titleId = `${elementId}-${option}-title`;
    const descriptionId = `${elementId}-${option}-description`;

    return (
      <label className="option-card" key={option}>
        <input
          className="option-card__input"
          type="radio"
          name={elementId}
          value={option}
          checked={this.getSelectedOption() === option}
          onChange={this.handleChange}
          aria-labelledby={titleId}
          aria-describedby={hasDetails ? descriptionId : undefined}
        />
        <div className="option-card__body">
          <div className="option-card__head">
            <span className="option-card__dot" aria-hidden="true" />
            <span className="option-card__title" id={titleId}>
              {title}
            </span>
            {tag && (
              <span
                className={classNames('option-card__tag', {
                  'is-highlighted': highlightTag,
                })}
              >
                {isLocked && (
                  <svg
                    className="option-card__lock"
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
                {tag}
              </span>
            )}
          </div>
          {hasDetails && (
            <div className="option-card__details" id={descriptionId}>
              {description && (
                <p className="option-card__description">{description}</p>
              )}
              {!_.isEmpty(points) && (
                <ul className="option-card__points">
                  {_.map(points, (point, index) => (
                    <li className="option-card__point" key={index}>
                      <span className="option-card__tick" aria-hidden="true">
                        &#10003;
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {preview && (
            <div className="option-card__preview" aria-hidden="true">
              {preview}
            </div>
          )}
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
      selectedOption: this.getSelectedOption(),
      selectOption: this.selectOption,
    });

    if (_.isNil(notice) || notice === false) {
      return null;
    }

    return (
      <div className="option-cards-redux-form-element__notice">{notice}</div>
    );
  }

  render() {
    const { field, name, elementId, helpText, className } = this.props;

    const classes = classNames('option-cards-redux-form-element', className);
    const isError = fieldInError(field);
    const helpBlockText = isError ? field.error : helpText;

    return (
      <FormGroup
        className={classes}
        controlId={elementId}
        validationState={isError ? 'error' : 'success'}
      >
        {name && <ControlLabel>{name}</ControlLabel>}
        <fieldset className="option-cards-redux-form-element__options">
          <legend className="option-cards-redux-form-element__legend">
            {name}
          </legend>
          {_.map(this.getOptions(), this.renderOption)}
        </fieldset>
        {this.renderNotice()}
        {helpBlockText && <HelpBlock>{helpBlockText}</HelpBlock>}
      </FormGroup>
    );
  }
}
