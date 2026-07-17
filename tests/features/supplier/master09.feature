@purchaseorder09

Feature: Create and Process UK Purchase Order

    As a Procurement and Sourcing user
    I want to create and process a Purchase Order
    So that purchased inventory can be received into the warehouse.

    Background:
        Given I navigate to the D365 page

    Scenario Outline: Create and Process UK Purchase Order

    #######################################################################
    # Navigation
    #######################################################################

        When I open Procurement and Sourcing and navigate to Purchase Orders

        Then I should be redirected to the Purchase Orders page

        And the pages load completely

    #######################################################################
    # Purchase Order Header
    #######################################################################

        When I click on New button

        And I create a Purchase Order with:

            | Field            | Value                |
            | Vendor account | <Vendor Account>   |
            | Site                    | <Site>               |
            | Warehouse        | <Warehouse>          |

        Then the Purchase Order should be create successfully

        And a Purchase Order Number should be generated

        And I save the generated Purchase Order Number

    #######################################################################
    # Purchase Order Line
    #######################################################################

        When I add a Purchase Order Line with:

            | Field       | Value           |
            | Item number | <Item Number>   |
            | Quantity    | <Quantity>      |

        Then the Purchase Order Line should be created successfully

        And I save the Purchase Order

    #######################################################################
    # Purchase Inquiry
    #######################################################################

        When I open the Purchase menu

        And I open Purchase Inquiry

        And I confirm the Purchase Inquiry

        Then the Purchase Inquiry should be completed successfully

    #######################################################################
    # Purchase Order Line Update
    #######################################################################

        When I update the Purchase Order Line with:

            | Field | Value |
            | Unit  | <Unit> |

        And I save the Purchase Order

        Then the Purchase Order should be updated successfully

    #######################################################################
    # Purchase Order Confirmation
    #######################################################################

        When I open the Purchase menu

        And I click Confirm Purchase Order

        And I confirm the Purchase Order with:

            | Field | Value |
            | Unit  | <Unit> |

        Then the Purchase Order should be confirme successfully

    #######################################################################
    # Inventory Registration
    #######################################################################

        When I open Registration

        And I add a Registration Line

        And I configure the Registration with:

            | Field          | Value              |
            | Receipt status | <Receipt Status>   |

        Then the Registration page should be displayed successfully

            #######################################################################
    # Batch Registration
    #######################################################################

        When I open Batch Details

        And I create a new Batch with:

            | Field        | Value          |
            | Batch number | <Batch Number> |

        Then a Batch Number should be generated

        And I save the generated Batch Number

        And I return to the Registration page

        When I update the Registration Details with:

            | Field         | Value             |
            | Batch number  | <Batch Number>    |
            | Location      | <Location>        |
            | License plate | <License Plate>   |

        And I confirm the Registration

        Then the Inventory should be registered successfully

    #######################################################################
    # Product Receipt
    #######################################################################

        When I open the Receive menu

        And I click Product Receipt

        And I post the Product Receipt with:

            | Field           | Value                    |
            | Product receipt | <Product Receipt Number> |

        Then a Product Receipt Number should be generated

        And the Product Receipt should be poste successfully

    
    #######################################################################
    # Test Data
    #######################################################################

    Examples:

        | Vendor Account | Site | Warehouse | Item Number | Quantity | Unit | Receipt Status | Batch Number | Location | License Plate | Product Receipt Number |
        | S1326            | LE   | LE        | UKREL00022  | 1000     | kg   | Ordered        | AUTO_BATCH   | Floor    | 00000000001786 | AUTO_RECEIPT |