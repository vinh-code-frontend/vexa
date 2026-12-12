namespace Vexa.Application.Validators;

public sealed class CreateBrandRequestValidator : AbstractValidator<CreateBrandRequest>
{
    public CreateBrandRequestValidator()
    {
        RuleFor(request => request.Name)
            .NotEmpty()
            .WithMessage("Name is required.")
            .MaximumLength(100)
            .WithMessage("Name must not exceed 100 characters.");

        RuleFor(request => request.Description)
            .MaximumLength(500)
            .WithMessage("Description must not exceed 500 characters.");

        RuleFor(request => request.LogoUrl)
            .MaximumLength(500)
            .WithMessage("LogoUrl must not exceed 500 characters.")
            .When(request => !BrandLogoValidation.IsBase64DataUrl(request.LogoUrl));

        RuleFor(request => request.LogoUrl)
            .Must((_, logoUrl) => BrandLogoValidation.IsBase64FileWithinLimit(logoUrl))
            .WithMessage("LogoUrl base64 content must not exceed 5 MB.");

        RuleFor(request => request.DisplayOrder)
            .GreaterThanOrEqualTo(0)
            .WithMessage("DisplayOrder must be greater than or equal to 0.");
    }
}

public sealed class UpdateBrandRequestValidator : AbstractValidator<UpdateBrandRequest>
{
    public UpdateBrandRequestValidator()
    {
        RuleFor(request => request.Name)
            .NotEmpty()
            .WithMessage("Name is required.")
            .MaximumLength(100)
            .WithMessage("Name must not exceed 100 characters.");

        RuleFor(request => request.Description)
            .MaximumLength(500)
            .WithMessage("Description must not exceed 500 characters.");

        RuleFor(request => request.LogoUrl)
            .MaximumLength(500)
            .WithMessage("LogoUrl must not exceed 500 characters.")
            .When(request => !BrandLogoValidation.IsBase64DataUrl(request.LogoUrl));

        RuleFor(request => request.LogoUrl)
            .Must((_, logoUrl) => BrandLogoValidation.IsBase64FileWithinLimit(logoUrl))
            .WithMessage("LogoUrl base64 content must not exceed 5 MB.");

        RuleFor(request => request.DisplayOrder)
            .GreaterThanOrEqualTo(0)
            .WithMessage("DisplayOrder must be greater than or equal to 0.");
    }
}

internal static class BrandLogoValidation
{
    private const long MaxBase64FileSize = 5L * 1024 * 1024;

    public static bool IsBase64DataUrl(string? logoUrl)
    {
        if (string.IsNullOrWhiteSpace(logoUrl) ||
            !logoUrl.StartsWith("data:", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        int commaIndex = logoUrl!.IndexOf(',');
        return commaIndex >= 0 &&
            logoUrl[..commaIndex].EndsWith(";base64", StringComparison.OrdinalIgnoreCase);
    }

    public static bool IsBase64FileWithinLimit(string? logoUrl)
    {
        if (logoUrl is null || !IsBase64DataUrl(logoUrl))
        {
            return true;
        }

        int commaIndex = logoUrl.IndexOf(',');
        ReadOnlySpan<char> base64Content = logoUrl.AsSpan()[(commaIndex + 1)..];
        long base64Length = 0;
        int paddingLength = 0;

        foreach (char character in base64Content)
        {
            if (char.IsWhiteSpace(character))
            {
                continue;
            }

            base64Length++;
            if (character == '=')
            {
                paddingLength++;
            }
        }

        if (base64Length == 0 || base64Length % 4 != 0)
        {
            return true;
        }

        long decodedFileSize = (base64Length / 4 * 3) - Math.Min(paddingLength, 2);
        return decodedFileSize <= MaxBase64FileSize;
    }
}

public sealed class BrandUpdateStatusRequestValidator : AbstractValidator<BrandUpdateStatusRequest>
{
    public BrandUpdateStatusRequestValidator()
    {
        RuleFor(x => x.Ids)
            .NotEmpty()
            .WithMessage("At least one brand ID is required.");

        RuleForEach(x => x.Ids)
            .GreaterThan(0)
            .WithMessage("Brand ID must be greater than 0.");
    }
}