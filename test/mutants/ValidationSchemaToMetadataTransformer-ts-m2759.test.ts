import { ValidationSchemaToMetadataTransformer } from '../../src/validation-schema/ValidationSchemaToMetadataTransformer';
import { ValidationSchema } from '../../src/validation-schema/ValidationSchema';

describe('ValidationSchemaToMetadataTransformer', () => {
  it('should produce a metadata entry for every property of the schema', () => {
    const schema: ValidationSchema = {
      name: 'Post',
      properties: {
        author: [{ type: 'isString', message: 'author must be a string' }],
        title: [{ type: 'isNotEmpty', message: 'title should not be empty' }],
      },
    };

    const metadatas = new ValidationSchemaToMetadataTransformer().transform(schema);

    expect(metadatas).toHaveLength(2);
    expect(metadatas[0].type).toBe('isString');
    expect(metadatas[0].propertyName).toBe('author');
    expect(metadatas[1].type).toBe('isNotEmpty');
    expect(metadatas[1].propertyName).toBe('title');
  });
});
