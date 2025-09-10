package org.craftedsw.domain;

import static org.craftedsw.domain.Amount.amountOf;

import java.time.LocalDate;
import java.util.List;

public class Account {
	private final Clock clock;
	private final TransactionsRepository transactionsRepository;
	private final StatementPrinter statementPrinter;

	public Account(Clock clock, TransactionsRepository transactionsRepository, StatementPrinter statementPrinter) {
		this.clock = clock;
		this.transactionsRepository = transactionsRepository;
		this.statementPrinter = statementPrinter;
	}

	public void deposit(Amount value) {
		recordTransaction(value);
	}

	public void withdraw(Amount value) {
		recordTransaction(value.negative());
	}

	public void printStatement() {
		List<Transaction> transactions = transactionsRepository.all();
		Amount runningBalance = amountOf(0);
		// Gera linhas do extrato em ordem reversa
		List<StatementLine> statementLines = new java.util.LinkedList<>();
		for (Transaction transaction : transactions) {
			runningBalance = transaction.balanceAfterTransaction(runningBalance);
			statementLines.add(0, new StatementLine(transaction, runningBalance));
		}
		statementPrinter.print(statementLines);
	}

	private void recordTransaction(Amount value) {
		LocalDate today = clock.today();
		Transaction transaction = new Transaction(value, today);
		transactionsRepository.add(transaction);
	}
}
