package org.craftedsw.domain.test;

import static org.craftedsw.builders.DateCreator.date;
import static org.craftedsw.builders.TransactionBuilder.aTransaction;
import static org.craftedsw.domain.Amount.amountOf;
import static org.mockito.Mockito.verify;

import java.io.PrintStream;
import java.util.Date;

import org.craftedsw.domain.Account;
import org.craftedsw.domain.Amount;
import org.craftedsw.domain.Clock;
import org.craftedsw.domain.TransactionsRepository;
import org.craftedsw.domain.StatementPrinter;
import org.craftedsw.domain.Transaction;
import org.craftedsw.domain.StatementLine;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.mockito.Mock;
import org.mockito.runners.MockitoJUnitRunner;

@RunWith(MockitoJUnitRunner.class)
public class AccountTest {
	@Mock private Clock clock;
	@Mock private TransactionsRepository transactionsRepository;
	@Mock private StatementPrinter statementPrinter;
	private Account account;

	@Before
	public void initialise() {
		account = new Account(clock, transactionsRepository, statementPrinter);
	}

	@Test public void
	should_add_deposit_transaction_to_repository() {
		Amount depositAmount = amountOf(1000);
		java.time.LocalDate depositDate = java.time.LocalDate.of(2012, 1, 10);
		org.mockito.Mockito.when(clock.today()).thenReturn(depositDate);

		account.deposit(depositAmount);

		org.mockito.Mockito.verify(transactionsRepository).add(org.mockito.ArgumentMatchers.argThat(
			t -> t != null && t.balanceAfterTransaction(amountOf(0)).equals(depositAmount)
		));
	}

	@Test public void
	should_add_withdraw_transaction_to_repository() {
		Amount withdrawAmount = amountOf(500);
		java.time.LocalDate withdrawDate = java.time.LocalDate.of(2012, 1, 12);
		org.mockito.Mockito.when(clock.today()).thenReturn(withdrawDate);

		account.withdraw(withdrawAmount);

		org.mockito.Mockito.verify(transactionsRepository).add(org.mockito.ArgumentMatchers.argThat(
			t -> t != null && t.balanceAfterTransaction(amountOf(0)).equals(amountOf(-500))
		));
	}

	@Test public void
	should_print_statement() {
		// Arrange
		java.util.List<Transaction> transactions = new java.util.ArrayList<>();
		transactions.add(new Transaction(amountOf(1000), java.time.LocalDate.of(2012, 1, 10)));
		org.mockito.Mockito.when(transactionsRepository.all()).thenReturn(transactions);

		// Act
		account.printStatement();

		// Assert
		org.mockito.Mockito.verify(statementPrinter).print(org.mockito.ArgumentMatchers.anyList());
	}
}
