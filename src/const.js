export const PROPERTY_TYPES = {
  STRING: 'string',
  OBJECT: 'object',
  INTEGER: 'integer',
  NUMBER: 'number',
  ARRAY: 'array',
  BOOLEAN: 'boolean',
};

export const PROPERTY_FORMATS = {
  ATTACHMENT: 'attachment',
  SINGLE_LINE: 'single-line',
  MULTI_LINE: 'multi-line',
  HTML: 'html',
  COLOR: 'color',
  URI: 'uri',
  NUMBER: 'number',
  INTEGER: 'integer',
  GEOLOCATION: 'geolocation',
  DATE_TIME: 'date-time',
  ENTITY_REFERENCE: 'entity-reference',
  ENTITY_REFERENCE_ARRAY: 'entity-reference-array',
  ARRAY: 'array',
  BOOLEAN: 'boolean',
  DROPDOWN: 'dropdown',
  FONT: 'font',
};

// How a property is drawn when its format has more than one look. A form
// builder that does not know the value draws the format's plain field.
// `style-preset` is an older name for `option-cards`, kept for schemas that
// already use it.
export const PROPERTY_PRESENTATIONS = {
  OPTION_CARDS: 'option-cards',
  STYLE_PRESET: 'style-preset',
};

export const PROPERTY_REFERENCED_SCHEMAS = {
  IMAGE_ATTACHMENT: 'shoutem.core.image-attachments',
  VIDEO_ATTACHMENT: 'shoutem.core.video-attachments',
};
