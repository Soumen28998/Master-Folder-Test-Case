@product06
Feature: Create and Configure UK Product

    As a Product Information Management user
    I want to create and configure a UK Product
    So that it can be released to a legal entity and used for procurement transactions.

    Background:
        Given I navigate to the Orkla dashboard

    Scenario Outline: Create and Configure UK Product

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

    ###########################################################################
    # Product Template
    ###########################################################################

        When I open the Product tab

        And I apply Product Template:

            | Field         | Value            |
            | Template Name | <Template Name>  |

        Then the Product Template should be applied successfully

    ###########################################################################
    # Sales Tax
    ###########################################################################

        When I enable Edit mode

        And I configure Item Sales Tax Group with:

            | Field                 | Value                    |
            | Item Sales Tax Group  | <Item Sales Tax Group>   |

        Then the Sales Tax Group should be updated

    ###########################################################################
    # Purchase Setup
    ###########################################################################

        When I open Purchase Setup

        And I add Approved Vendor with:

            | Field  | Value     |
            | Vendor | <Vendor>  |

        Then the Approved Vendor should be added successfully

    ###########################################################################
    # Purchase Configuration
    ###########################################################################

        When I configure Purchase Parameters with:

            | Field                         | Value                             |
            | Approved vendor check method  | <Vendor Check Method>             |
            | Direct delivery               | <Direct Delivery>                 |
            | Direct delivery warehouse     | <Warehouse>                       |
            | Country/Region                | <Country>                         |

        Then the Purchase Parameters should be saved successfully

    ###########################################################################
    # Unit Conversions
    ###########################################################################

        When I open Unit Conversions

        And I create an Intra Class Conversion with:

            | Field  | Value          |
            | From   | <Intra From>   |
            | Factor | <Intra Factor> |
            | To     | <Intra To>     |

        And I create an Inter Class Conversion with:

            | Field  | Value          |
            | From   | <Inter From>   |
            | Factor | <Inter Factor> |
            | To     | <Inter To>     |

        And I create another Inter Class Conversion with:

            | Field  | Value            |
            | From   | <Inter2 From>    |
            | Factor | <Inter2 Factor>  |
            | To     | <Inter2 To>      |

        Then all Unit Conversions should be available

    ###########################################################################
    # Purchase Price
    ###########################################################################

        When I update Purchase Price with:

            | Field | Value |
            | Price | <Purchase Price> |

        And I open Manage Costs

        And I update Cost Price with:

            | Field | Value |
            | Price | <Cost Price> |

        And I save the Product

        Then the Product should be saved successfully

    


 Examples:

            | ProductType | ProductName | SearchName | Language | Unit | ProductScope | LegalEntity | OwnerGroup    | ProductLifecycle | Company | ItemNumber | TemplateName            | 
            | Item        | UKOV788     | UKOV788    | en-GB    | kg   | Global       | OV01        | Tenbury Wells | 20               | OV01    | UKOV788    | Traded Items Conf - KGs | 
        
        #| Product type | Product name | Language | Search name | Unit | Product scope | Company | Product owner group | Lifecycle State | Template Name | Item Sales Tax Group | Vendor | Vendor Check Method | Direct Delivery | Warehouse | Country | Intra From | Intra Factor | Intra To | Inter From | Inter Factor | Inter To | Inter2 From | Inter2 Factor | Inter2 To | Purchase Price | Cost Price |
        #| Item              | AUTO                | en-GB     | en-GB            | kg    | Global | OV01 | Tenbury Wells | 20 | Traded Items Conf - KGs | SG | UKSUP0014 | Not allowed | Yes | TWD | GBR | kg | 40 | pl | ea | 25 | kg | pl | 1000 | kg | 5 | 5 |