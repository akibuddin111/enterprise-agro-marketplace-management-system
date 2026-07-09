package com.krishisheba.product.service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.krishisheba.catalog.dao.CatalogDao;
import com.krishisheba.catalog.entity.Brand;
import com.krishisheba.catalog.entity.Category;
import com.krishisheba.catalog.entity.ProductAttribute;
import com.krishisheba.catalog.entity.ProductAttributeValue;
import com.krishisheba.catalog.entity.Subcategory;
import com.krishisheba.catalog.entity.Unit;
import com.krishisheba.product.dao.ProductDao;
import com.krishisheba.product.dto.ProductMediaRequest;
import com.krishisheba.product.dto.ProductMediaResponse;
import com.krishisheba.product.dto.ProductRequest;
import com.krishisheba.product.dto.ProductResponse;
import com.krishisheba.product.dto.ProductVariantAttributeRequest;
import com.krishisheba.product.dto.ProductVariantAttributeResponse;
import com.krishisheba.product.dto.ProductVariantRequest;
import com.krishisheba.product.dto.ProductVariantResponse;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductMedia;
import com.krishisheba.product.entity.ProductVariant;
import com.krishisheba.product.mapper.ProductMapper;
import com.krishisheba.vendor.dao.VendorDao;
import com.krishisheba.vendor.entity.Vendor;

@Service
public class ProductService {
    private final ProductDao productDao;
    private final CatalogDao catalogDao;
    private final VendorDao vendorDao;
    private final ProductMapper mapper;

    public ProductService(ProductDao productDao, CatalogDao catalogDao, VendorDao vendorDao, ProductMapper mapper) {
        this.productDao = productDao;
        this.catalogDao = catalogDao;
        this.vendorDao = vendorDao;
        this.mapper = mapper;
    }
    public List<ProductResponse> getProducts(Map<String, String> filters) {
        return productDao.findProducts().stream().filter(p -> matches(p, filters)).map(mapper::toResponse).toList();
    }
    public ProductResponse getProduct(Long id) { return mapper.toResponse(productDao.findProduct(id)); }
    public ProductResponse createProduct(ProductRequest request) {
        Product product = mapper.toProduct(request, findVendorSafe(request.vendorId()), findCategorySafe(request.categoryId()), findSubcategorySafe(request.subcategoryId()), findBrandSafe(request.brandId()), findUnitSafe(request.unitId()));
        return mapper.toResponse(productDao.save(product));
    }
    public ProductResponse updateProduct(Long id, ProductRequest request) {
        Product product = productDao.findProduct(id);
        mapper.updateProduct(product, request, findVendorOrCurrent(request.vendorId(), product.getVendor()), findCategoryOrCurrent(request.categoryId(), product.getCategory()), findSubcategoryOrCurrent(request.subcategoryId(), product.getSubcategory()), findBrandOrCurrent(request.brandId(), product.getBrand()), findUnitOrCurrent(request.unitId(), product.getUnit()));
        productDao.update(product);
        return mapper.toResponse(product);
    }
    public void deleteProduct(Long id) { productDao.delete(productDao.findProduct(id)); }
    public ProductResponse approve(Long id) {
        Product product = productDao.findProduct(id);
        product.setApprovalStatus("APPROVED");
        product.setWorkflowStatus("LIVE");
        product.setLifecycleStatus("ACTIVE");
        product.setStatus("ACTIVE");
        product.setApprovedAt(LocalDateTime.now());
        productDao.update(product);
        return mapper.toResponse(product);
    }
    public ProductResponse reject(Long id) {
        Product product = productDao.findProduct(id);
        product.setApprovalStatus("REJECTED");
        product.setWorkflowStatus("REJECTED");
        productDao.update(product);
        return mapper.toResponse(product);
    }
    public List<ProductVariantResponse> getVariants(Long productId) { return productDao.findVariants(productId).stream().map(mapper::toResponse).toList(); }
    public ProductVariantResponse getVariant(Long id) { return mapper.toResponse(productDao.findVariant(id)); }
    public ProductVariantResponse createVariant(ProductVariantRequest request) { return mapper.toResponse(productDao.save(mapper.toVariant(request, product(request.productId())))); }
    public ProductVariantResponse updateVariant(Long id, ProductVariantRequest request) {
        ProductVariant variant = productDao.findVariant(id);
        mapper.updateVariant(variant, request, request.productId() == null ? variant.getProduct() : productDao.findProduct(request.productId()));
        productDao.update(variant);
        return mapper.toResponse(variant);
    }
    public List<ProductMediaResponse> getMedia(Long productId) { return productDao.findMedia(productId).stream().map(mapper::toResponse).toList(); }
    public ProductMediaResponse createMedia(ProductMediaRequest request) {
        Product product = request.productId() == null ? null : productDao.findProduct(request.productId());
        ProductVariant variant = request.variantId() == null ? null : productDao.findVariant(request.variantId());
        return mapper.toResponse(productDao.save(mapper.toMedia(request, product, variant)));
    }
    public ProductMediaResponse uploadProductImage(Long productId, MultipartFile image) {
        if (image.isEmpty()) {
            throw new IllegalArgumentException("Image file cannot be empty");
        }

        String contentType = image.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new IllegalArgumentException("File must be an image");
        }

        String originalFilename = image.getOriginalFilename();
        if (originalFilename == null) {
            throw new IllegalArgumentException("Invalid file name");
        }

        String fileExtension = originalFilename.substring(originalFilename.lastIndexOf(".") + 1).toLowerCase();
        if (!List.of("jpg", "jpeg", "png", "webp").contains(fileExtension)) {
            throw new IllegalArgumentException("Only JPG, JPEG, PNG, and WEBP images are allowed");
        }

        try {
            String uploadDir = System.getProperty("user.dir") + File.separator + "uploads";
            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String uniqueFileName = "product-" + productId + "-" + UUID.randomUUID().toString().substring(0, 8) + "." + fileExtension;
            Path filePath = uploadPath.resolve(uniqueFileName);
            image.transferTo(filePath.toFile());

            String relativePath = "/uploads/" + uniqueFileName;

            ProductMedia media = new ProductMedia();
            media.setProduct(productDao.findProduct(productId));
            media.setMediaType("IMAGE");
            media.setFileUrl(relativePath);
            media.setStatus("ACTIVE");
            media.setPrimaryMedia(false);
            media.setSortOrder(0);

            return mapper.toResponse(productDao.save(media));
        } catch (IOException e) {
            throw new RuntimeException("Failed to save image file: " + e.getMessage(), e);
        }
    }
    public List<ProductVariantAttributeResponse> getVariantAttributes(Long variantId) { return productDao.findVariantAttributes(variantId).stream().map(mapper::toResponse).toList(); }
    public ProductVariantAttributeResponse createVariantAttribute(ProductVariantAttributeRequest request) {
        ProductVariant variant = request.variantId() == null ? null : productDao.findVariant(request.variantId());
        ProductAttribute attribute = request.attributeId() == null ? null : catalogDao.findProductAttribute(request.attributeId());
        ProductAttributeValue attributeValue = request.attributeValueId() == null ? null : catalogDao.findProductAttributeValue(request.attributeValueId());
        return mapper.toResponse(productDao.save(mapper.toVariantAttribute(variant, attribute, attributeValue)));
    }
    private Product product(Long id) { return id == null ? null : productDao.findProduct(id); }
    private Vendor vendor(Long id) { return id == null ? null : vendorDao.findById(id); }
    private Vendor findVendorSafe(Long id) {
        if (id == null) return null;
        try {
            return vendorDao.findById(id);
        } catch (Exception e) {
            return null;
        }
    }
    private Category findCategorySafe(Long id) {
        if (id == null) return null;
        try {
            return catalogDao.findCategory(id);
        } catch (Exception e) {
            return null;
        }
    }
    private Subcategory findSubcategorySafe(Long id) {
        if (id == null) return null;
        try {
            return catalogDao.findSubcategory(id);
        } catch (Exception e) {
            return null;
        }
    }
    private Brand findBrandSafe(Long id) {
        if (id == null) return null;
        try {
            return catalogDao.findBrand(id);
        } catch (Exception e) {
            return null;
        }
    }
    private Unit findUnitSafe(Long id) {
        if (id == null) return null;
        try {
            return catalogDao.findUnit(id);
        } catch (Exception e) {
            return null;
        }
    }
    private Category category(Long id) { return id == null ? null : catalogDao.findCategory(id); }
    private Subcategory subcategory(Long id) { return id == null ? null : catalogDao.findSubcategory(id); }
    private Brand brand(Long id) { return id == null ? null : catalogDao.findBrand(id); }
    private Unit unit(Long id) { return id == null ? null : catalogDao.findUnit(id); }
    private Vendor vendorOrCurrent(Long id, Vendor current) { return id == null ? current : vendor(id); }
    private Vendor findVendorOrCurrent(Long id, Vendor current) {
        if (id == null) return current;
        try {
            return vendorDao.findById(id);
        } catch (Exception e) {
            return current;
        }
    }
    private Category categoryOrCurrent(Long id, Category current) { return id == null ? current : category(id); }
    private Category findCategoryOrCurrent(Long id, Category current) {
        if (id == null) return current;
        try {
            return catalogDao.findCategory(id);
        } catch (Exception e) {
            return current;
        }
    }
    private Subcategory subcategoryOrCurrent(Long id, Subcategory current) { return id == null ? current : subcategory(id); }
    private Subcategory findSubcategoryOrCurrent(Long id, Subcategory current) {
        if (id == null) return current;
        try {
            return catalogDao.findSubcategory(id);
        } catch (Exception e) {
            return current;
        }
    }
    private Brand brandOrCurrent(Long id, Brand current) { return id == null ? current : brand(id); }
    private Brand findBrandOrCurrent(Long id, Brand current) {
        if (id == null) return current;
        try {
            return catalogDao.findBrand(id);
        } catch (Exception e) {
            return current;
        }
    }
    private Unit unitOrCurrent(Long id, Unit current) { return id == null ? current : unit(id); }
    private Unit findUnitOrCurrent(Long id, Unit current) {
        if (id == null) return current;
        try {
            return catalogDao.findUnit(id);
        } catch (Exception e) {
            return current;
        }
    }
    private boolean matches(Product p, Map<String, String> filters) {
        if (filters == null || filters.isEmpty()) return true;
        return filters.entrySet().stream().allMatch(e -> switch (e.getKey()) {
            case "approvalStatus" -> e.getValue().equalsIgnoreCase(p.getApprovalStatus());
            case "lifecycleStatus", "status" -> e.getValue().equalsIgnoreCase(p.getLifecycleStatus()) || e.getValue().equalsIgnoreCase(p.getStatus());
            case "vendorId" -> p.getVendor() != null && e.getValue().equals(String.valueOf(p.getVendor().getId()));
            case "categoryId" -> p.getCategory() != null && e.getValue().equals(String.valueOf(p.getCategory().getId()));
            case "subcategoryId" -> p.getSubcategory() != null && e.getValue().equals(String.valueOf(p.getSubcategory().getId()));
            case "brandId" -> p.getBrand() != null && e.getValue().equals(String.valueOf(p.getBrand().getId()));
            case "unitId" -> p.getUnit() != null && e.getValue().equals(String.valueOf(p.getUnit().getId()));
            case "search", "keyword" -> p.getName() != null && p.getName().toLowerCase().contains(e.getValue().toLowerCase());
            default -> true;
        });
    }
}
