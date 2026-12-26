using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Shinec.Api.Data;

public static class AdminBootstrap
{
    public static async Task CreateAsync(IServiceProvider services)
    {
        var email = Environment.GetEnvironmentVariable("SHINEC_ADMIN_EMAIL");
        var password = Environment.GetEnvironmentVariable("SHINEC_ADMIN_PASSWORD");
        if (string.IsNullOrWhiteSpace(email) || string.IsNullOrEmpty(password))
            throw new InvalidOperationException("Set SHINEC_ADMIN_EMAIL and SHINEC_ADMIN_PASSWORD before creating an admin.");

        var roles = services.GetRequiredService<RoleManager<IdentityRole>>();
        var users = services.GetRequiredService<UserManager<IdentityUser>>();
        var db = services.GetRequiredService<ShinecDbContext>();
        await using var transaction = await db.Database.BeginTransactionAsync();
        foreach (var role in new[] { "Admin", "Editor", "Sales" })
        {
            if (!await roles.RoleExistsAsync(role))
                EnsureSuccess(await roles.CreateAsync(new IdentityRole(role)));
        }

        if (await users.FindByEmailAsync(email) is not null)
            throw new InvalidOperationException("An account with this email already exists.");

        var user = new IdentityUser { UserName = email, Email = email };
        EnsureSuccess(await users.CreateAsync(user, password));
        EnsureSuccess(await users.AddToRoleAsync(user, "Admin"));
        await transaction.CommitAsync();
        Console.WriteLine("Admin account created.");
    }

    private static void EnsureSuccess(IdentityResult result)
    {
        if (!result.Succeeded)
            throw new InvalidOperationException(string.Join("; ", result.Errors.Select(error => error.Description)));
    }
}
