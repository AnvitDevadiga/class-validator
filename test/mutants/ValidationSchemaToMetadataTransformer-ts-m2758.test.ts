import { ValidationSchemaToMetadataTransformer } from '../../src/validation-schema/ValidationSchemaToMetadataTransformer';
import { ValidationSchema } from '../../src/validation-schema/ValidationSchema';

describe('ValidationSchemaToMetadataTransformer', () => {
  it('should transform each property validation into a validation metadata', () => {
    const schema: ValidationSchema = {
      name: 'User',
      properties: {
        firstName: [
          {
            type: 'isString',
            message: 'firstName must be a string',
            groups: ['create'],
            always: true,
            each: false,
          },
        ],
      },
    };

    const metadatas = new ValidationSchemaToMetadataTransformer().transform(schema);

    expect(metadatas).toHaveLength(1);
    expect(metadatas[0].type).toBe('isString');
    expect(metadatas[0].target).toBe('User');
    expect(metadatas[0].propertyName).toBe('firstName');
    expect(metadatas[0].message).toBe('firstName must be a string');
    expect(metadatas[0].groups).toEqual(['create']);
    expect(metadatas[0].always).toBe(true);
  });

  it('should produce one metadata per validation across all properties', () => {
    const schema: ValidationSchema = {
      name: 'Post',
      properties: {
        title: [{ type: 'isString' }, { type: 'minLength', constraints: [3] }],
        views: [{ type: 'isInt' }],
      },
    };

    const metadatas = new ValidationSchemaToMetadataTransformer().transform(schema);

    expect(metadatas).toHaveLength(3);
    expect(metadatas.map(m => [m.propertyName, m.type])).toEqual([
      ['title', 'isString'],
      ['title', 'minLength'],
      ['views', 'isInt'],
    ]);
    expect(metadatas[1].constraints).toEqual([3]);
  });

  it('should return no metadata when the schema has no properties', () => {
    const schema: ValidationSchema = { name: 'Empty', properties: {} };

    expect(new ValidationSchemaToMetadataTransformer().transform(schema)).toEqual([]);
  });
});
