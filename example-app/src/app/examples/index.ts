import { ExampleDefinition } from '../example-registry';
import { CART_BUILDER_EXAMPLE } from './array-form';
import { CAPTCHA_EXAMPLE } from './captcha';
import { ASYNC_VALIDATION_EXAMPLE } from './async-validate';
import { BASIC_FORM_EXAMPLE } from './basic-form';
import { COMMON_FIELDS_EXAMPLE } from './common-fields';
import { CROSS_VALIDATION_EXAMPLE } from './cross-field-validation';
import { EXTENSIBILITY_EXAMPLE } from './extensible-form';
import { EXTENSIBLE_WIZARD_EXAMPLE } from './extensible-form-wizard';
import { DYNAMIC_SELECT_FETCH_EXAMPLE } from './fetch-data';
import { FORM_FIELDS_EXAMPLE } from './form-fields';
import { ICONS_FIELDS_EXAMPLE } from './icons-form';
import { LAZY_LOADING_FIELDS_EXAMPLE } from './lazy-loading';
import { SIMPLE_FORM_EXAMPLE } from './order-form';
import { DYNAMIC_CONTENT } from './dynamic-content';
import { SIMPLE_VALIDATION_FORM } from './validation-rules';
import { DYNAMIC_SELECT_FETCH_REMOTE_EXAMPLE } from './fetch-remote';
import { THEMING_EXAMPLE } from './theming';
import { AUTOCOMPLETE_SEARCH_EXAMPLE } from './autocomplete-search';
import { GENERATE_FORM_EXAMPLE } from './generate-form';
import { NESTED_GROUPS_EXAMPLE } from './nested-groups';
import { LAYOUTS_FORM_EXAMPLE } from './layouts-form';
import { JSON_FORM_EXAMPLE } from './json-form';
import { SERVER_VALIDATION_EXAMPLE } from './server-validation';
import { NORMALIZE_FORM_EXAMPLE } from './normalize-form';
import { MODEL_TO_JSON_EXAMPLE } from './model-to-json';
import { LIVE_QUOTES_EXAMPLE } from './live-quotes';

/** In sidebar order: groups follow `CATEGORIES`, examples keep this order inside their group. */
export const EXAMPLES: ExampleDefinition[] = [
  // Getting started
  BASIC_FORM_EXAMPLE,
  // Fields
  FORM_FIELDS_EXAMPLE,
  COMMON_FIELDS_EXAMPLE,
  ICONS_FIELDS_EXAMPLE,
  LAYOUTS_FORM_EXAMPLE,
  NESTED_GROUPS_EXAMPLE,
  CART_BUILDER_EXAMPLE,
  // Validation
  SIMPLE_VALIDATION_FORM,
  CROSS_VALIDATION_EXAMPLE,
  ASYNC_VALIDATION_EXAMPLE,
  CAPTCHA_EXAMPLE,
  DYNAMIC_CONTENT,
  // Data-driven forms
  JSON_FORM_EXAMPLE,
  MODEL_TO_JSON_EXAMPLE,
  NORMALIZE_FORM_EXAMPLE,
  SERVER_VALIDATION_EXAMPLE,
  DYNAMIC_SELECT_FETCH_EXAMPLE,
  AUTOCOMPLETE_SEARCH_EXAMPLE,
  LIVE_QUOTES_EXAMPLE,
  GENERATE_FORM_EXAMPLE,
  // Customising
  EXTENSIBILITY_EXAMPLE,
  LAZY_LOADING_FIELDS_EXAMPLE,
  THEMING_EXAMPLE,
  // Showcase
  SIMPLE_FORM_EXAMPLE,
  EXTENSIBLE_WIZARD_EXAMPLE,
  DYNAMIC_SELECT_FETCH_REMOTE_EXAMPLE,
];
