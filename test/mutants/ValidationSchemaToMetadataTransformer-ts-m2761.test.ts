import { ValidationSchemaToMetadataTransformer } from '../../src/validation-schema/ValidationSchemaToMetadataTransformer';
import { ValidationSchema } from '../../src/validation-schema/ValidationSchema';

describe('ValidationSchemaToMetadataTransformer', () => {
  it('should create a metadata with target, property, type and name for each validation', () => {
    const schema: ValidationSchema = {
      name: 'Author',
      properties: {
        email: [{ type: 'isEmail', name: 'emailCheck' }],
      },
    };

    const metadatas = new ValidationSchemaToMetadataTransformer().transform(schema);

    expect(metadatas).toHaveLength(1);
    expect(metadatas[0].target).toBe('Author');
    expect(metadatas[0].propertyName).toBe('email');
    expect(metadatas[0].type).toBe('isEmail');
    expect(metadatas[0].name).toBe('emailCheck');
  });
});
