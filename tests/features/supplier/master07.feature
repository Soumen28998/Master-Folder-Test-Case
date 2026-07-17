@product07

Feature: Create and Configure Manufactured Product

    As a Product Information Management user
    I want to create a Manufactured Product
    So that it can be released and configured for purchasing and inventory transactions.

    Background:
        Given I navigate to the Orkla dashboard

    Scenario Outline: Create Manufactured Product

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

        #//////////////////////////////////////////////////////////////
        # we have to change from here
        #/////////////////////////////////////////////////////////////////


        ####################################################################
        # Purchase Setup
        ####################################################################

        When I enable Edit mode

        And I open Purchase Setup

        And I add Approved Vendor

            | Field  | Value    |
            | Vendor | <Vendor> |

        And I configure Purchase Parameters

            | Field                        | Value                 |
            | Approved vendor check method | <Vendor Check Method> |
            | Direct delivery warehouse    | <Warehouse>           |

        Then Purchase Setup should be saved successfully

        ####################################################################
        # Unit Conversion
        ####################################################################

        When I open Unit Conversions

        And I create Intra Class Conversion

            | Field  | Value          |
            | From   | <Intra From>   |
            | Factor | <Intra Factor> |
            | To     | <Intra To>     |

        And I create Inter Class Conversion

            | Field  | Value          |
            | From   | <Inter From>   |
            | Factor | <Inter Factor> |
            | To     | <Inter To>     |

        Then Unit Conversions should be created successfully

        ####################################################################
        # Purchase Price
        ####################################################################

        When I update Purchase Price

            | Field | Value            |
            | Price | <Purchase Price> |

        And I open Manage Costs

        And I update Cost Price

            | Field | Value        |
            | Price | <Cost Price> |

        And I save the Product

        Then the Product should be saved successfully

        ####################################################################
        # Validation
        ####################################################################

        When I capture the generated Item Number

        And I capture the generated Product Number

        Then the generated Item Number should match the released Item Number

        And the generated Product Number should match the created Product Number

        And the Manufactured Product should be created successfully

        Examples:

            | ProductType | ProductName | SearchName | Language | Unit | ProductScope | LegalEntity | OwnerGroup    | ProductLifecycle | Company | ItemNumber | TemplateName            |
            | Item        | UKOV788     | UKOV788    | en-GB    | kg   | Global       | OV01        | Tenbury Wells | 20               | OV01    | UKOV788    | Traded Items Conf - KGs |

#  | Product Type | Product Name   | Language | Unit | Product Scope | Company | Owner Group | Lifecycle State | Template Name          | Vendor | Vendor Check Method | Warehouse | Intra From | Intra Factor | Intra To | Inter From | Inter Factor | Inter To | Purchase Price | Cost Price |
#  | Item         | OV1MANUProduct | en-GB    | ea   | Global        | OV01    | St Ives     | 20              | Finished Goods EA (SI) | S0016  | Not allowed         | SI        | pl         | 60           | ea       | ea         | 12.5         | kg       | 5              | 5          |