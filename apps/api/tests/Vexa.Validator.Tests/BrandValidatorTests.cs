using FluentValidation.TestHelper;
using Vexa.Application.DTOs;
using Vexa.Application.Validators;

namespace Vexa.Validator.Tests;

public class BrandValidatorTests
{
    [Fact]
    public void Create_should_reject_base64_logo_larger_than_5_mb()
    {
        byte[] fileContent = new byte[6 * 1024 * 1024];
        CreateBrandRequest request = new()
        {
            Name = "Brand",
            LogoUrl = $"data:image/png;base64,{Convert.ToBase64String(fileContent)}"
        };
        CreateBrandRequestValidator validator = new();

        TestValidationResult<CreateBrandRequest> result = validator.TestValidate(request);

        result.ShouldHaveValidationErrorFor(item => item.LogoUrl)
            .WithErrorMessage("LogoUrl base64 content must not exceed 5 MB.");
    }

    [Fact]
    public void Create_should_allow_a_regular_logo_url()
    {
        CreateBrandRequest request = new()
        {
            Name = "Brand",
            LogoUrl = "https://example.com/logo.png"
        };
        CreateBrandRequestValidator validator = new();

        TestValidationResult<CreateBrandRequest> result = validator.TestValidate(request);

        result.ShouldNotHaveValidationErrorFor(item => item.LogoUrl);
    }
}
