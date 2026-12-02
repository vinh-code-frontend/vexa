namespace Vexa.Application.Exceptions;

public class BadRequestException(string message, object? data = null)
    : AppException(message, StatusCodes.Status400BadRequest, data);
