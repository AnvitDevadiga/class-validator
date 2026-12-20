import { ValidationSchemaToMetadataTransformer } from '../../src/validation-schema/ValidationSchemaToMetadataTransformer';
import { ValidationSchema } from '../../src/validation-schema/ValidationSchema';

describe('ValidationSchemaToMetadataTransformer', () => {
  it('should add a metadata entry with type, target and property name for each validation', () => {
    const schema: ValidationSchema = {
      name: 'Post',
      properties: {
        author: [{ type: 'isString', message: 'author must be a string' }],
      },
    };

    const metadatas = new ValidationSchemaToMetadataTransformer().transform(schema);

    expect(metadatas).toHaveLength(1);
    expect(metadatas[0].type).toBe('isString');
    expect(metadatas[0].target).toBe('Post');
    expect(metadatas[0].propertyName).toBe('author');
    expect(metadatas[0].message).toBe('author must be a string');
  });
});
