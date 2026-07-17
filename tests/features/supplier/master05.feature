@product05
Feature: Create and Configure EU Product

    As a Product Management user
    I want to create and configure products
    So that products can be released and used in business transactions

    Background:

        Given I navigate to the Orkla dashboard

    Scenario Outline: Create Configure and Release EU Product

        # ---------------- Product Navigation ----------------

        And I click on module icon
        And I click on Product information management
        And I click on products
        Then I should be redirected to the Orkla UAT2 Product Management page
        And the product page loads completely

        # ---------------- Product Creation ----------------

        When I click the New button to create a new product
        And I fill in the Product Creation section with:

            | Field       | Value         |
            | ProductType | <ProductType> |
            | ProductName | <ProductName> |
            | SearchName  | <SearchName>  |
            | Language    | <Language>    |
            | Unit        | <Unit>        |

        And I click OK to create the product
        And I fill in the Product Details section with:

            | Field             | Value              |
            | ProductScope      | <ProductScope>     |
            | LegalEntity       | <LegalEntity>      |
            | ProductOwnerGroup | <OwnerGroup>       |
            | ProductLifecycle  | <ProductLifecycle> |

        When I save the product record
        Then the product is created successfully

        # ---------------- Release Product ----------------

        When I click Release Products
        And I search for the product using:

            | Field      | Value        |
            | ItemNumber | <ItemNumber> |

        And I select the product for release:

            | Field      | Value        |
            | ItemNumber | <ItemNumber> |

        And I filter the company with:

            | Field   | Value     |
            | Company | <Company> |

        And I confirm the product release
        Then the product is released successfully to the selected company

        # --------------- Product Template ----------------

        When I open the Product tab

            | Field      | Value        |
            | ItemNumber | <ItemNumber> |
            
        And I click Apply template
        And I select product template:

            | Field        | Value          |
            | TemplateName | <TemplateName> |

        And I confirm the template
        Then the template is applied successfully

#//////////////////////////////////////////////////////////////////////////////
        # ---------------- Sales Tax ----------------

        When I enable edit mode
        And I configure Item Sales Tax Group:

            | Field             | Value           |
            | ItemSalesTaxGroup | <SalesTaxGroup> |

        And I save the product record
        Then sales tax group should be updated

        # ---------------- Purchase Setup ----------------

        When I open Purchase Setup
        And I add Approved Vendor:

            | Field  | Value    |
            | Vendor | <Vendor> |

        And I save the purchase setup
        Then vendor should be added successfully

        # ---------------- Purchase Parameters ----------------

        When I configure purchase parameters:

            | Field                     | Value                       |
            | ApprovedVendorCheckMethod | <ApprovedVendorCheckMethod> |
            | DirectDelivery            | <DirectDelivery>            |
            | Warehouse                 | <Warehouse>                 |
            | CountryRegion             | <CountryRegion>             |

        And I save the changes
        Then purchase configuration should be saved

        # ---------------- Unit Conversion ----------------

        When I open Unit Conversion
        And I create unit conversion:
            | Field  | Value      |
            | From   | <FromUnit> |
            | Factor | <Factor>   |
            | To     | <ToUnit>   |

        Then unit conversion should be created

        # ---------------- Pricing ----------------

        When I update Purchase Price:
            | Field | Value           |
            | Price | <PurchasePrice> |

        And I update Cost Price:
            | Field | Value       |
            | Price | <CostPrice> |

        And I save the record
        Then pricing should be saved successfully

        Examples:

            | ProductType | ProductName | SearchName | Language | Unit | ProductScope | LegalEntity | OwnerGroup    | ProductLifecycle | Company | ItemNumber | TemplateName            | SalesTaxGroup | Vendor    | ApprovedVendorCheckMethod | DirectDelivery | Warehouse | CountryRegion | FromUnit | Factor | ToUnit | PurchasePrice | CostPrice |
            | Item        | UKOV788     | UKOV788    | en-GB    | kg   | Global       | OV01        | Tenbury Wells | 20               | OV01    | UKOV788    | Traded Items Conf - KGs | SG            | EUSUP0010 | Not allowed               | Yes            | TWD       | DEU           | kg       | 40     | pl     | 5             | 5         |