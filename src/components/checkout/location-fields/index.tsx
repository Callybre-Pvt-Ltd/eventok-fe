import { Input } from 'antd';
import { FormField } from '@/components/checkout/form-field';
import { StateSelect } from '@/components/global/state-select';
import { useLocationFields, type LocationFieldsProps } from './helper';
import { Grid } from './styled';

/** PIN code, city and state, in the order people know from delivery apps. */
export function LocationFields({
  idPrefix,
  values,
  errors,
  onChange,
  pincodeOptional = false,
  size,
}: LocationFieldsProps) {
  const { t, changePincode } = useLocationFields(onChange);

  return (
    <Grid>
      <FormField
        label={t('storefront.checkoutPincode')}
        optionalLabel={pincodeOptional ? t('storefront.optional') : undefined}
        htmlFor={`${idPrefix}-pincode`}
        error={errors.pincode}
      >
        <Input
          id={`${idPrefix}-pincode`}
          size={size}
          status={errors.pincode ? 'error' : undefined}
          value={values.pincode}
          onChange={event => changePincode(event.target.value)}
          placeholder={t('common.pincodeHint')}
          inputMode="numeric"
          autoComplete="postal-code"
        />
      </FormField>
      <FormField
        label={t('common.cityLabel')}
        htmlFor={`${idPrefix}-city`}
        error={errors.city}
      >
        <Input
          id={`${idPrefix}-city`}
          size={size}
          status={errors.city ? 'error' : undefined}
          value={values.city}
          onChange={event => onChange('city', event.target.value)}
          autoComplete="address-level2"
          maxLength={100}
        />
      </FormField>
      <FormField
        label={t('common.stateLabel')}
        htmlFor={`${idPrefix}-state`}
        error={errors.state}
      >
        <StateSelect
          id={`${idPrefix}-state`}
          size={size}
          status={errors.state ? 'error' : undefined}
          value={values.state}
          onChange={state => onChange('state', state ?? '')}
        />
      </FormField>
    </Grid>
  );
}
