using System.Text.RegularExpressions;

namespace Shinec.Api.Controllers;

internal static partial class ContentValidation
{
    public static bool IsSlug(string slug) => SlugPattern().IsMatch(slug);

    [GeneratedRegex(@"^[a-z0-9]+(?:-[a-z0-9]+)*$")]
    private static partial Regex SlugPattern();
}
