import { ValidationSchemaToMetadataTransformer } from '../../src/validation-schema/ValidationSchemaToMetadataTransformer';
import { ValidationSchema } from '../../src/validation-schema/ValidationSchema';

describe('ValidationSchemaToMetadataTransformer', () => {
  it('should carry message, groups, always and each from the schema validation into the metadata', () => {
    const schema: ValidationSchema = {
      name: 'Tag',
      properties: {
        labels: [
          {
            type: 'isString',
            message: 'labels must contain strings',
            groups: ['update'],
            always: true,
            each: true,
          },
        ],
      },
    };

    const metadatas = new ValidationSchemaToMetadataTransformer().transform(schema);

    expect(metadatas).toHaveLength(1);
    expect(metadatas[0].message).toBe('labels must contain strings');
    expect(metadatas[0].groups).toEqual(['update']);
    expect(metadatas[0].always).toBe(true);
    expect(metadatas[0].each).toBe(true);
  });
});
