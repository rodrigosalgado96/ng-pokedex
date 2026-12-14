import { camelize, capitalizeFirstLetter, toCamelCaseKey } from './case.utils';

describe('case utils', () => {
  it('converts snake case keys and nested objects', () => {
    expect(toCamelCaseKey('front_default')).toBe('frontDefault');
    expect(camelize({ front_default: 'image', nested_value: { pokemon_name: 'Pikachu' } })).toEqual(
      {
        frontDefault: 'image',
        nestedValue: { pokemonName: 'Pikachu' },
      },
    );
  });

  it('handles arrays and primitive values', () => {
    expect(camelize([{ pokemon_name: 'Pikachu' }])).toEqual([{ pokemonName: 'Pikachu' }]);
    expect(camelize(null)).toBeNull();
    expect(camelize('Pikachu')).toBe('Pikachu');
  });

  it('capitalizes the first letter', () => {
    expect(capitalizeFirstLetter('pikachu')).toBe('Pikachu');
  });
});
