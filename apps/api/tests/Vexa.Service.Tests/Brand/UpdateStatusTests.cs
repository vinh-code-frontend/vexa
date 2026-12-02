namespace Vexa.Service.Tests.Brand;

public class StatusServiceTests
{
    private readonly IBrandRepository _repository = Substitute.For<IBrandRepository>();
    private readonly BrandService _service;

    public StatusServiceTests()
    {
        _service = new BrandService(
            _repository,
            Substitute.For<AutoMapper.IMapper>(),
            Substitute.For<ICurrentUserService>());
    }

    [Fact]
    public async Task UpdateStatusAsync_WhenAllBrandsExist_ReturnsUpdatedCount()
    {
        List<BrandEntity> brands = [CreateBrand(1, false), CreateBrand(2, false)];
        _repository.GetByListIdsAsync(Arg.Any<List<int>>()).Returns(brands);
        _repository.UpdateStatusAsync(brands, true).Returns(2);

        int result = await _service.UpdateStatusAsync(new BrandUpdateStatusRequest
        {
            Ids = [1, 2],
            IsActive = true
        });

        Assert.Equal(2, result);
        await _repository.Received(1).GetByListIdsAsync(Arg.Is<List<int>>(ids => ids.SequenceEqual(new[] { 1, 2 })));
        await _repository.Received(1).UpdateStatusAsync(brands, true);
    }

    [Fact]
    public async Task UpdateStatusAsync_WhenIdsContainDuplicates_QueriesDistinctIds()
    {
        List<BrandEntity> brands = [CreateBrand(1, false), CreateBrand(2, false)];
        _repository.GetByListIdsAsync(Arg.Any<List<int>>()).Returns(brands);
        _repository.UpdateStatusAsync(brands, true).Returns(2);

        int result = await _service.UpdateStatusAsync(new BrandUpdateStatusRequest
        {
            Ids = [1, 1, 2],
            IsActive = true
        });

        Assert.Equal(2, result);
        await _repository.Received(1).GetByListIdsAsync(Arg.Is<List<int>>(ids => ids.SequenceEqual(new[] { 1, 2 })));
    }

    [Fact]
    public async Task UpdateStatusAsync_WhenAnyBrandIsMissing_ThrowsNotFoundAndDoesNotUpdate()
    {
        _repository.GetByListIdsAsync(Arg.Any<List<int>>()).Returns([CreateBrand(1, false)]);

        await Assert.ThrowsAsync<NotFoundException>(() =>
            _service.UpdateStatusAsync(new BrandUpdateStatusRequest
            {
                Ids = [1, 2],
                IsActive = true
            }));

        await _repository.DidNotReceiveWithAnyArgs().UpdateStatusAsync(default!, default);
    }

    [Fact]
    public async Task UpdateStatusAsync_WhenBrandsAlreadyHaveTargetStatus_ReturnsZero()
    {
        List<BrandEntity> brands = [CreateBrand(1, true), CreateBrand(2, true)];
        _repository.GetByListIdsAsync(Arg.Any<List<int>>()).Returns(brands);
        _repository.UpdateStatusAsync(brands, true).Returns(0);

        int result = await _service.UpdateStatusAsync(new BrandUpdateStatusRequest
        {
            Ids = [1, 2],
            IsActive = true
        });

        Assert.Equal(0, result);
        await _repository.Received(1).UpdateStatusAsync(brands, true);
    }

    private static BrandEntity CreateBrand(int id, bool isActive)
    {
        return new BrandEntity
        {
            Id = id,
            Name = $"Brand {id}",
            Slug = $"brand-{id}",
            IsActive = isActive
        };
    }
}
