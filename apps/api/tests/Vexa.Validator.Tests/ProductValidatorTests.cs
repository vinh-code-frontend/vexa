using FluentValidation.TestHelper;
using Vexa.Application.DTOs;
using Vexa.Application.Validators;

namespace Vexa.Validator.Tests;

public class ProductValidatorTests
{
    [Fact]
    public void Create_should_require_name_and_references()
    {
        CreateProductRequest request = new() { Name = "", BrandId = Guid.Empty, CategoryId = Guid.Empty };
        CreateProductRequestValidator validator = new();

        TestValidationResult<CreateProductRequest> result = validator.TestValidate(request);

        result.ShouldHaveValidationErrorFor(item => item.Name);
        result.ShouldHaveValidationErrorFor(item => item.BrandId);
        result.ShouldHaveValidationErrorFor(item => item.CategoryId);
    }

    [Fact]
    public void Update_should_allow_missing_name_and_slug()
    {
        UpdateProductRequest request = new() { BrandId = Guid.NewGuid(), CategoryId = Guid.NewGuid() };
        UpdateProductRequestValidator validator = new();

        TestValidationResult<UpdateProductRequest> result = validator.TestValidate(request);

        result.ShouldNotHaveValidationErrorFor(item => item.BrandId);
        result.ShouldNotHaveValidationErrorFor(item => item.CategoryId);
    }
}
