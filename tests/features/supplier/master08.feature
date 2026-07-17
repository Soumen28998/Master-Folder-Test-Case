@salesagreement @ov01 @regression @smoke
Feature: Create and Configure Sales Agreement

    As a Sales and Marketing user
    I want to create a Sales Agreement
    So that customer purchase commitments can be managed for future sales orders.

    Background:
        Given I navigate to the D365 Home page

    ###########################################################################
    # Navigation
    ###########################################################################

    Scenario Outline: Create Sales Agreement

        When I open Sales and Marketing and navigate to Sales Agreements

        Then I should be redirected to the Sales Agreements page

        And the page load completely

        ###########################################################################
        # Create Sales Agreement Header
        ###########################################################################

        When I click the New button

        And I create a Sales Agreement with:

            | Field                          | Value                |
            | Customer account               | <Customer Account>   |
            | Customer reference             | <Customer Reference> |
            | Sales agreement classification | <Classification>     |

        Then the Sales Agreement header should be created successfully

        ###########################################################################
        # Agreement Information
        ###########################################################################

        When I open the General tab

        And I verify the Customer Account

        And I verify the Customer Reference

        And I verify the Agreement Classification

        Then the Sales Agreement information should be displayed correctly

        ###########################################################################
        # Sales Agreement Line
        ###########################################################################

        When I click Add Line

        And I enter Sales Agreement Line Details:

            | Field       | Value         |
            | Item number | <Item Number> |
            | Quantity    | <Quantity>    |

        And I enter Sales Agreement Line Details:

            | Field      | Value        |
            | Unit       | <Unit>       |
            | Unit price | <Unit Price> |

        Then the Sales Agreement Line should be created successfully

        ###########################################################################
        # Agreement Expiration
        ###########################################################################

        When I update the Agreement Expiration with:

            | Field           | Value             |
            | Expiration date | <Expiration Date> |

        Then the Expiration Date should be updated successfully

        ###########################################################################
        # Agreement Status
        ###########################################################################

        When I update the Agreement Status with:

            | Field  | Value    |
            | Status | <Status> |

        Then the Agreement Status should be updated successfully

        ###########################################################################
        # Save Sales Agreement
        ###########################################################################

        When I save the Sales Agreement

        Then the Sales Agreement should be saved successfully

        ###########################################################################
        # Validation
        ###########################################################################

        When I capture the Sales Agreement Number

        And I capture the Agreement Status

        Then the Sales Agreement Number should be generated

        And the Agreement Status should be "<Status>"

        ###########################################################################
        # Business Validation
        ###########################################################################

        Then the Customer Account should be "<Customer Account>"

        And the Customer Reference should be "<Customer Reference>"

        And the Sales Agreement Classification should be "<Classification>"

        And the Item Number should be "<Item Number>"

        And the Agreement Quantity should be "<Quantity>"

        And the Agreement Unit should be "<Unit>"

        And the Agreement Unit Price should be "<Unit Price>"

        And the Agreement Expiration Date should be "<Expiration Date>"

        And the Sales Agreement Status should be "<Status>"

        ###########################################################################
        # End-to-End Validation
        ###########################################################################

        Then the Sales Agreement should be created successfully

        And the Sales Agreement should be available in the Sales Agreements list

        And the Sales Agreement should be ready for Sales Order processing

        ###########################################################################
        # Test Data
        ###########################################################################

        Examples:

            | Customer Account | Customer Reference   | Classification  | Item Number | Quantity | Unit | Unit Price | Expiration Date | Status    |
            | UKCUST0006       | Test sales agreement | Sales Agreement | UKREL00022  | 1000     | kg   | 10         | 31/12/2025      | Effective |